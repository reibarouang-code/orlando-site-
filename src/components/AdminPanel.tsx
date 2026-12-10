import { useEffect, useRef, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Check,
  Compass,
  Eye,
  EyeOff,
  FolderKanban,
  ImagePlus,
  Layers,
  Loader2,
  Lock,
  LogOut,
  Pencil,
  PhoneCall,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  User,
  X,
} from 'lucide-react';
import {
  getDefaultPortfolioState,
  type CustomContentItem,
  type PortfolioContentState,
  type ProjectItem,
  type PublicationItem,
  type SkillDomain,
  type SkillIconKey,
} from '../data/portfolioData';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';
import {
  createSiteItemInSupabase,
  createSlugId,
  deleteCustomItemById,
  deleteProjectById,
  deletePublicationById,
  deleteSiteItemInSupabase,
  deleteSkillByTitle,
  saveSiteSettingsInSupabase,
  updateSiteItemInSupabase,
  upsertCustomItem,
  upsertProject,
  upsertPublication,
  upsertSkill,
} from '../utils/contentStore';
import {
  sanitizeExternalLinkUrl,
  sanitizeMediaUrl,
  validatePortraitFile,
} from '../utils/portfolioLogic';
import { sanitizeVideoUrl } from '../utils/nicheMediaLogic';

interface AdminPanelProps {
  content: PortfolioContentState;
  isLoadingContent: boolean;
  onUpdateContent: (next: PortfolioContentState) => void;
  onRefreshContent: () => Promise<void>;
  onExitAdmin: () => void;
}

type AdminTab =
  | 'custom'
  | 'projects'
  | 'publications'
  | 'skills'
  | 'contacts'
  | 'identity';

type DeleteTarget =
  | { kind: 'custom'; id: string; label: string }
  | { kind: 'project'; id: string; label: string }
  | { kind: 'publication'; id: string; label: string }
  | { kind: 'skill'; title: string; label: string }
  | { kind: 'reset'; label: string };

const MAX_PERSISTED_IMAGE_BYTES = 1.5 * 1024 * 1024; // 1.5 MB para caber com segurança no localStorage

function readImageAsDataUrl(
  file: File,
  onSuccess: (dataUrl: string) => void,
  onError: (msg: string) => void
) {
  const check = validatePortraitFile(file);
  if (!check.valid) {
    onError(check.error ?? 'Formato de imagem inválido.');
    return;
  }
  if (file.size > MAX_PERSISTED_IMAGE_BYTES) {
    onError(
      'Para guardar localmente no navegador, escolha uma imagem até 1,5 MB ou cole um link HTTPS.'
    );
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      onSuccess(reader.result);
    } else {
      onError('Não foi possível ler a imagem selecionada.');
    }
  };
  reader.onerror = () => {
    onError('Erro ao carregar o ficheiro de imagem.');
  };
  reader.readAsDataURL(file);
}

const INPUT_CLASS =
  'mt-1.5 w-full rounded-xl border border-white/14 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#71717A] focus:border-white focus:outline-none';

export function AdminPanel({
  content,
  isLoadingContent,
  onUpdateContent,
  onRefreshContent,
  onExitAdmin,
}: AdminPanelProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(isSupabaseConfigured);

  // Estado de login (Supabase Auth)
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Estado do dashboard autenticado
  const [activeTab, setActiveTab] = useState<AdminTab>('custom');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [isMutating, setIsMutating] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);

  // Modais / Formulários de criação e edição
  const [editingCustom, setEditingCustom] = useState<CustomContentItem | null>(
    null
  );
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(
    null
  );
  const [editingPublication, setEditingPublication] =
    useState<PublicationItem | null>(null);
  const [editingSkill, setEditingSkill] = useState<{
    item: SkillDomain;
    previousTitle?: string;
  } | null>(null);
  const [mediaError, setMediaError] = useState<string | null>(null);

  // Estado de edição de Contactos Oficiais & Redes
  const [contactDraft, setContactDraft] = useState(content.contact);
  const [socialsDraft, setSocialsDraft] = useState(content.socials);

  // Estado de edição da Identidade & Retrato
  const [identityDraft, setIdentityDraft] = useState(content.identity);

  const feedbackTimerRef = useRef<number | null>(null);

  // Verificar sessão Supabase Auth em tempo real
  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    let mounted = true;
    void supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;
      if (error) {
        setLoginError(error.message);
      }
      setSession(data.session ?? null);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return;
      setSession(nextSession);
      setAuthLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // Manter drafts sincronizados com atualizações vindas da nuvem
  useEffect(() => {
    setContactDraft(content.contact);
    setSocialsDraft(content.socials);
    setIdentityDraft(content.identity);
  }, [content]);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) {
        window.clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  const notify = (message: string) => {
    setActionError(null);
    setFeedback(message);
    if (feedbackTimerRef.current) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = window.setTimeout(() => {
      setFeedback(null);
    }, 3500);
  };

  const persistSettings = async (
    nextState: PortfolioContentState,
    successMsg: string
  ): Promise<boolean> => {
    setIsMutating(true);
    setActionError(null);
    const result = await saveSiteSettingsInSupabase(nextState);
    setIsMutating(false);

    if (result.error || !result.data) {
      setActionError(
        result.error ?? 'Não foi possível guardar as alterações no Supabase.'
      );
      return false;
    }

    onUpdateContent(result.data);
    notify(successMsg);
    return true;
  };

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!supabase) {
      setLoginError(
        'Supabase ainda não configurado. Defina VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY nas variáveis de ambiente.'
      );
      return;
    }
    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      setLoginError('Introduza o e-mail e a senha de administrador.');
      return;
    }

    setIsSigningIn(true);
    setLoginError(null);

    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password,
    });

    setIsSigningIn(false);

    if (error || !data.session) {
      setLoginError(
        error?.message === 'Invalid login credentials'
          ? 'Credenciais inválidas. Verifique o e-mail e a senha no Supabase Auth.'
          : error?.message || 'Não foi possível iniciar sessão.'
      );
      return;
    }

    setSession(data.session);
    setEmail('');
    setPassword('');
    void onRefreshContent();
  };

  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSession(null);
    setEditingCustom(null);
    setEditingProject(null);
    setEditingPublication(null);
    setEditingSkill(null);
    setDeleteTarget(null);
    setFeedback(null);
    setActionError(null);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setIsMutating(true);
    setActionError(null);

    if (deleteTarget.kind === 'custom') {
      const res = await deleteSiteItemInSupabase(deleteTarget.id);
      setIsMutating(false);
      if (res.error) {
        setActionError(res.error);
        return;
      }
      onUpdateContent({
        ...content,
        customItems: deleteCustomItemById(content.customItems, deleteTarget.id),
      });
      notify(`"${deleteTarget.label}" removido do Supabase com sucesso.`);
      setDeleteTarget(null);
      return;
    }

    if (deleteTarget.kind === 'project') {
      const nextState: PortfolioContentState = {
        ...content,
        projects: deleteProjectById(content.projects, deleteTarget.id),
      };
      await persistSettings(
        nextState,
        `Projeto "${deleteTarget.label}" removido.`
      );
      setDeleteTarget(null);
      return;
    }

    if (deleteTarget.kind === 'publication') {
      const nextState: PortfolioContentState = {
        ...content,
        publications: deletePublicationById(
          content.publications,
          deleteTarget.id
        ),
      };
      await persistSettings(
        nextState,
        `Publicação "${deleteTarget.label}" removida.`
      );
      setDeleteTarget(null);
      return;
    }

    if (deleteTarget.kind === 'skill') {
      const nextState: PortfolioContentState = {
        ...content,
        skills: deleteSkillByTitle(content.skills, deleteTarget.title),
      };
      await persistSettings(
        nextState,
        `Competência "${deleteTarget.label}" removida.`
      );
      setDeleteTarget(null);
      return;
    }

    if (deleteTarget.kind === 'reset') {
      const defaults = getDefaultPortfolioState();
      const restored: PortfolioContentState = {
        ...defaults,
        customItems: content.customItems,
      };
      await persistSettings(
        restored,
        'Configurações e conteúdos padrão repostos na nuvem.'
      );
      setDeleteTarget(null);
    }
  };

  /* --------------------------------------------------------------------------
   * VERIFICAÇÃO INICIAL DE SESSÃO SUPABASE
   * ------------------------------------------------------------------------ */
  if (authLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#050505] px-4 text-[#F5F5F5]">
        <div className="liquid-glass flex items-center gap-3 rounded-full px-6 py-3.5 text-sm text-[#D4D4D8]">
          <Loader2
            className="h-4 w-4 animate-spin text-white"
            aria-hidden="true"
          />
          <span>A verificar sessão no Supabase...</span>
        </div>
      </div>
    );
  }

  /* --------------------------------------------------------------------------
   * TELA DE LOGIN (/admin) — SUPABASE AUTH
   * ------------------------------------------------------------------------ */
  if (!session) {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#050505] px-4 py-12 text-[#F5F5F5]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_0%,transparent_70%)] blur-3xl"
        />

        <div className="relative w-full max-w-md">
          <div className="mb-6 flex items-center justify-between">
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#D4D4D8] transition-colors hover:border-white/50 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-white" aria-hidden="true" />
              <span>Voltar ao site</span>
            </button>

            <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#A1A1AA]">
              ADMINISTRAÇÃO
            </span>
          </div>

          <div className="liquid-glass rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/25 bg-white/[0.08] text-white">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h1 className="font-serif text-2xl font-medium text-white">
                  Painel de Administração
                </h1>
                <p className="text-xs text-[#A1A1AA]">
                  ORLANDO | Digital Creative
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#A1A1AA]">
              Autentique-se com a sua conta Supabase para gerir os itens do site, contactos oficiais e configurações em tempo real.
            </p>

            {!isSupabaseConfigured && (
              <div
                role="status"
                className="mt-4 rounded-2xl border border-white/20 bg-white/[0.06] px-4 py-3 text-xs leading-relaxed text-[#F4F4F5]"
              >
                Variáveis <code className="font-mono">VITE_SUPABASE_URL</code> e{' '}
                <code className="font-mono">VITE_SUPABASE_ANON_KEY</code> não
                encontradas neste ambiente. Configure-as para ativar o login na
                nuvem.
              </div>
            )}

            <form onSubmit={handleLogin} className="mt-6 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  E-mail
                </label>
                <input
                  id="admin-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (loginError) setLoginError(null);
                  }}
                  placeholder="admin@exemplo.com"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Senha
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="admin-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (loginError) setLoginError(null);
                    }}
                    placeholder="Introduza a senha"
                    className="w-full rounded-xl border border-white/14 bg-[#0B0B0D] py-2.5 pr-11 pl-3.5 text-sm text-[#F5F5F5] placeholder:text-[#71717A] focus:border-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                    className="absolute inset-y-0 right-1 flex w-9 items-center justify-center text-[#8A8A93] transition-colors hover:text-white"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {loginError && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-400/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300"
                >
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                disabled={isSigningIn}
                className="liquid-glass-button inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white disabled:opacity-60"
              >
                {isSigningIn && (
                  <Loader2
                    className="h-4 w-4 animate-spin text-white"
                    aria-hidden="true"
                  />
                )}
                <span>
                  {isSigningIn ? 'A autenticar...' : 'Entrar no Painel'}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  /* --------------------------------------------------------------------------
   * PAINEL DE ADMINISTRAÇÃO AUTENTICADO
   * ------------------------------------------------------------------------ */
  const TABS: Array<{ id: AdminTab; label: string; icon: React.ReactNode }> = [
    {
      id: 'custom',
      label: `Itens & Secções (${content.customItems.length})`,
      icon: <Layers className="h-4 w-4" aria-hidden="true" />,
    },
    {
      id: 'projects',
      label: `Projetos (${content.projects.length})`,
      icon: <FolderKanban className="h-4 w-4" aria-hidden="true" />,
    },
    {
      id: 'publications',
      label: `Publicações (${content.publications.length})`,
      icon: <BookOpen className="h-4 w-4" aria-hidden="true" />,
    },
    {
      id: 'skills',
      label: `Competências (${content.skills.length})`,
      icon: <Compass className="h-4 w-4" aria-hidden="true" />,
    },
    {
      id: 'contacts',
      label: 'Contactos Oficiais',
      icon: <PhoneCall className="h-4 w-4" aria-hidden="true" />,
    },
    {
      id: 'identity',
      label: 'Identidade & Retrato',
      icon: <User className="h-4 w-4" aria-hidden="true" />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#050505] pb-16 text-[#F5F5F5]">
      {/* Cabeçalho fixo do Painel Admin */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#050505]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/25 bg-white/[0.08] text-white">
              <Lock className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-serif text-lg font-medium leading-tight text-white">
                ORLANDO <span className="text-[#A1A1AA]">Admin</span>
              </p>
              <p className="text-[11px] text-[#A1A1AA]">
                Sessão ativa: {session.user.email ?? 'Administrador'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#D4D4D8] transition-colors hover:border-white/50 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-white" aria-hidden="true" />
              <span>Ver site</span>
            </button>

            <button
              type="button"
              aria-label="Repor conteúdos padrão"
              onClick={() =>
                setDeleteTarget({
                  kind: 'reset',
                  label: 'configurações padrão',
                })
              }
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/12 px-3.5 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Repor padrão</span>
            </button>

            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-red-400/35 bg-red-500/10 px-4 py-1.5 text-xs font-medium text-red-200 transition-colors hover:border-red-400/60 hover:bg-red-500/20"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Terminar Sessão / Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-4 pt-8 sm:px-6 lg:px-8">
        {isLoadingContent && (
          <div className="mb-5 flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs text-[#A1A1AA]">
            <Loader2 className="h-3.5 w-3.5 animate-spin text-white" aria-hidden="true" />
            <span>A sincronizar dados com o Supabase...</span>
          </div>
        )}

        {actionError && (
          <div
            role="alert"
            className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
          >
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
              <span>{actionError}</span>
            </div>
            <button
              type="button"
              onClick={() => setActionError(null)}
              aria-label="Fechar erro"
              className="text-red-200/80 hover:text-red-100"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-white/30 bg-white/[0.08] px-4 py-3 text-sm text-white"
          >
            <div className="flex items-center gap-2.5">
              <Check className="h-4 w-4 text-white" aria-hidden="true" />
              <span>{feedback}</span>
            </div>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              aria-label="Fechar aviso"
              className="text-[#A1A1AA] hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Navegação por abas */}
        <div
          role="tablist"
          aria-label="Secções de administração"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto px-0.5 py-3"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(tab.id);
                  setMediaError(null);
                  if (tab.id === 'contacts') {
                    setContactDraft(content.contact);
                    setSocialsDraft(content.socials);
                  } else if (tab.id === 'identity') {
                    setIdentityDraft(content.identity);
                  }
                }}
                className={`inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-all ${
                  active
                    ? 'liquid-glass-active text-white'
                    : 'border border-white/12 bg-white/[0.03] text-[#A1A1AA] hover:border-white/25 hover:text-white'
                }`}
              >
                <span className={active ? 'text-white' : ''}>
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ====================================================================
         * ABA 1: ITENS & SECÇÕES PERSONALIZADAS
         * ==================================================================== */}
        {activeTab === 'custom' && (
          <section className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#F5F5F5]">
                  Itens &amp; Secções Personalizadas
                </h2>
                <p className="mt-1 text-sm text-[#A1A1AA]">
                  Adicione serviços, ofertas, produtos ou destaques exibidos automaticamente na página inicial e em Projetos.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMediaError(null);
                  setEditingCustom({
                    id: '',
                    title: '',
                    sectionLabel: 'Destaque',
                    description: '',
                    priceOrValue: null,
                    imageUrl: null,
                    imageAlt: '',
                    videoUrl: null,
                    ctaLabel: 'Saber mais',
                    ctaUrl: null,
                  });
                }}
                className="liquid-glass-button inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2 text-xs font-medium text-[#F5F5F5]"
              >
                <Plus className="h-4 w-4 text-white" aria-hidden="true" />
                <span>Adicionar item</span>
              </button>
            </div>

            {content.customItems.length === 0 ? (
              <div className="liquid-glass-card rounded-3xl p-8 text-center">
                <p className="font-serif text-xl text-[#F5F5F5]">
                  Ainda não existem itens personalizados.
                </p>
                <p className="mt-2 text-sm text-[#A1A1AA]">
                  Clique em “Adicionar item” para publicar um novo conteúdo com título, descrição, preço/valor opcional e imagem.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {content.customItems.map((item) => {
                  const safeImg = sanitizeMediaUrl(item.imageUrl);
                  return (
                    <article
                      key={item.id}
                      className="liquid-glass-card flex flex-col justify-between overflow-hidden rounded-3xl"
                    >
                      {safeImg && (
                        <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#0B0B0D]">
                          <img
                            src={safeImg}
                            alt={item.imageAlt || item.title}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      )}
                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#A1A1AA]">
                              {item.sectionLabel}
                            </span>
                            {item.priceOrValue && (
                              <span className="rounded-full border border-white/25 bg-white/[0.06] px-2.5 py-0.5 text-xs text-[#F4F4F5]">
                                {item.priceOrValue}
                              </span>
                            )}
                          </div>
                          <h3 className="mt-2 font-serif text-xl font-semibold text-[#F5F5F5]">
                            {item.title}
                          </h3>
                          <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#A1A1AA]">
                            {item.description}
                          </p>
                        </div>
                        <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4">
                          <button
                            type="button"
                            onClick={() => {
                              setMediaError(null);
                              setEditingCustom({ ...item });
                            }}
                            aria-label={`Editar "${item.title}"`}
                            className="inline-flex min-h-[36px] flex-1 items-center justify-center gap-1.5 rounded-full border border-white/14 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#F5F5F5] hover:border-white/50"
                          >
                            <Pencil className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                            <span>Editar</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setDeleteTarget({
                                kind: 'custom',
                                id: item.id,
                                label: item.title,
                              })
                            }
                            aria-label={`Apagar "${item.title}"`}
                            className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-full border border-red-400/30 bg-red-500/10 px-3.5 py-1.5 text-xs font-medium text-red-200 hover:bg-red-500/20"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Apagar</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* ====================================================================
         * ABA 2: PROJETOS
         * ==================================================================== */}
        {activeTab === 'projects' && (
          <section className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#F5F5F5]">
                  Gestão de Projetos
                </h2>
                <p className="mt-1 text-sm text-[#A1A1AA]">
                  Adicione novos projetos, edite os existentes ou remova entradas do portfólio.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMediaError(null);
                  setEditingProject({
                    id: '',
                    index: String(content.projects.length + 1).padStart(2, '0'),
                    title: '',
                    category: 'Produto Digital',
                    statusLabel: 'Em desenvolvimento',
                    priceOrValue: null,
                    shortDescription: '',
                    fullDescription: '',
                    objective: '',
                    technologies: null,
                    technologiesNote: 'Arquitetura moderna web e design editorial.',
                    focusAreas: ['Design Digital'],
                    imageUrl: null,
                    imageAlt: '',
                    videoUrl: null,
                    gallery: [],
                    externalUrl: null,
                    linkLabel: 'Explorar projeto',
                  });
                }}
                className="liquid-glass-button inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2 text-xs font-medium text-[#F5F5F5]"
              >
                <Plus className="h-4 w-4 text-white" aria-hidden="true" />
                <span>Adicionar projeto</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {content.projects.map((project) => (
                <article
                  key={project.id}
                  className="liquid-glass-card flex flex-col justify-between rounded-3xl p-5"
                >
                  <div className="flex items-start gap-4">
                    {project.imageUrl ? (
                      <img
                        src={project.imageUrl}
                        alt={project.imageAlt}
                        className="h-20 w-24 shrink-0 rounded-xl border border-white/10 object-cover"
                      />
                    ) : (
                      <div className="flex h-20 w-24 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#111111] text-xs text-[#71717A]">
                        Sem foto
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#A1A1AA]">
                        <span>{project.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                        {project.priceOrValue && (
                          <span className="rounded-full border border-white/25 bg-white/[0.06] px-2 py-0.5 text-[10px] text-[#F4F4F5]">
                            {project.priceOrValue}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1 font-serif text-xl font-semibold text-[#F5F5F5]">
                        {project.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-[#A1A1AA]">
                        {project.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setMediaError(null);
                        setEditingProject({ ...project });
                      }}
                      aria-label={`Editar projeto "${project.title}"`}
                      className="inline-flex min-h-[36px] flex-1 items-center justify-center gap-1.5 rounded-full border border-white/14 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#F5F5F5] hover:border-white/50"
                    >
                      <Pencil className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                      <span>Editar</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDeleteTarget({
                          kind: 'project',
                          id: project.id,
                          label: project.title,
                        })
                      }
                      aria-label={`Apagar projeto "${project.title}"`}
                      className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-full border border-red-400/30 bg-red-500/10 px-3.5 py-1.5 text-xs font-medium text-red-200 hover:bg-red-500/20"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Apagar</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ====================================================================
         * ABA 3: PUBLICAÇÕES
         * ==================================================================== */}
        {activeTab === 'publications' && (
          <section className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#F5F5F5]">
                  Biblioteca &amp; Publicações
                </h2>
                <p className="mt-1 text-sm text-[#A1A1AA]">
                  Publique novos ensaios, notas de investigação e reflexões.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMediaError(null);
                  setEditingPublication({
                    id: '',
                    index: String(content.publications.length + 1).padStart(
                      2,
                      '0'
                    ),
                    title: '',
                    category: 'Filosofia',
                    formatLabel: 'Ensaio & Reflexão',
                    excerpt: '',
                    bodyParagraphs: [''],
                    keyQuestions: [],
                    coverImageUrl: null,
                    coverImageAlt: '',
                  });
                }}
                className="liquid-glass-button inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2 text-xs font-medium text-[#F5F5F5]"
              >
                <Plus className="h-4 w-4 text-white" aria-hidden="true" />
                <span>Adicionar publicação</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {content.publications.map((pub) => (
                <article
                  key={pub.id}
                  className="liquid-glass-card flex flex-col justify-between rounded-3xl p-5"
                >
                  <div>
                    <p className="font-mono text-[11px] font-medium text-[#A1A1AA]">
                      {pub.index} · {pub.category} · {pub.formatLabel}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#F5F5F5]">
                      {pub.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs text-[#A1A1AA]">
                      {pub.excerpt}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setMediaError(null);
                        setEditingPublication({ ...pub });
                      }}
                      aria-label={`Editar publicação "${pub.title}"`}
                      className="inline-flex min-h-[36px] flex-1 items-center justify-center gap-1.5 rounded-full border border-white/14 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#F5F5F5] hover:border-white/50"
                    >
                      <Pencil className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                      <span>Editar</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDeleteTarget({
                          kind: 'publication',
                          id: pub.id,
                          label: pub.title,
                        })
                      }
                      aria-label={`Apagar publicação "${pub.title}"`}
                      className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-full border border-red-400/30 bg-red-500/10 px-3.5 py-1.5 text-xs font-medium text-red-200 hover:bg-red-500/20"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Apagar</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ====================================================================
         * ABA 4: COMPETÊNCIAS
         * ==================================================================== */}
        {activeTab === 'skills' && (
          <section className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#F5F5F5]">
                  Competências &amp; Disciplinas
                </h2>
                <p className="mt-1 text-sm text-[#A1A1AA]">
                  Atualize ou adicione novas áreas de especialidade.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setEditingSkill({
                    item: {
                      index: String(content.skills.length + 1).padStart(2, '0'),
                      iconKey: 'creativity',
                      category: 'Criação & Design',
                      title: '',
                      summary: '',
                      approach: '',
                      focusMarkers: [],
                    },
                  })
                }
                className="liquid-glass-button inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2 text-xs font-medium text-[#F5F5F5]"
              >
                <Plus className="h-4 w-4 text-white" aria-hidden="true" />
                <span>Adicionar competência</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {content.skills.map((skill) => (
                <article
                  key={skill.title}
                  className="liquid-glass-card flex flex-col justify-between rounded-3xl p-5"
                >
                  <div>
                    <p className="font-mono text-[11px] font-medium text-[#A1A1AA]">
                      {skill.index} · {skill.category}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#F5F5F5]">
                      {skill.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs text-[#A1A1AA]">
                      {skill.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        setEditingSkill({
                          item: { ...skill },
                          previousTitle: skill.title,
                        })
                      }
                      aria-label={`Editar competência "${skill.title}"`}
                      className="inline-flex min-h-[36px] flex-1 items-center justify-center gap-1.5 rounded-full border border-white/14 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#F5F5F5] hover:border-white/50"
                    >
                      <Pencil className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                      <span>Editar</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDeleteTarget({
                          kind: 'skill',
                          title: skill.title,
                          label: skill.title,
                        })
                      }
                      aria-label={`Apagar competência "${skill.title}"`}
                      className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-full border border-red-400/30 bg-red-500/10 px-3.5 py-1.5 text-xs font-medium text-red-200 hover:bg-red-500/20"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Apagar</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ====================================================================
         * ABA 5: CONTACTOS OFICIAIS
         * ==================================================================== */}
        {activeTab === 'contacts' && (
          <section className="mt-8">
            <div className="liquid-glass-card rounded-3xl p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-[#F5F5F5]">
                Contactos Oficiais &amp; Redes Sociais
              </h2>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                Qualquer alteração aqui atualiza de imediato a página inicial, a secção Contactos e o rodapé.
              </p>

              <form
                className="mt-6 space-y-5"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const cleanInstagramUrl =
                    sanitizeExternalLinkUrl(contactDraft.instagramUrl) ??
                    content.contact.instagramUrl;
                  const cleanSocials = socialsDraft.map((s) => ({
                    ...s,
                    url: sanitizeExternalLinkUrl(s.url),
                  }));
                  const nextState: PortfolioContentState = {
                    ...content,
                    contact: {
                      ...contactDraft,
                      whatsappNumber:
                        contactDraft.whatsappNumber?.trim() || null,
                      professionalEmail:
                        contactDraft.professionalEmail?.trim() || null,
                      instagramUrl: cleanInstagramUrl,
                    },
                    socials: cleanSocials,
                  };
                  await persistSettings(
                    nextState,
                    'Contactos oficiais guardados no Supabase.'
                  );
                }}
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-whatsapp"
                      className="block text-xs font-medium text-[#D4D4D8]"
                    >
                      Número de WhatsApp
                    </label>
                    <input
                      id="contact-whatsapp"
                      type="text"
                      value={contactDraft.whatsappNumber ?? ''}
                      onChange={(e) =>
                        setContactDraft((prev) => ({
                          ...prev,
                          whatsappNumber: e.target.value,
                        }))
                      }
                      placeholder="+244 933 239 701"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#D4D4D8]"
                    >
                      E-mail profissional
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={contactDraft.professionalEmail ?? ''}
                      onChange={(e) =>
                        setContactDraft((prev) => ({
                          ...prev,
                          professionalEmail: e.target.value,
                        }))
                      }
                      placeholder="orlandoalfredo46@gmail.com"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-wa-message"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Mensagem predefinida do WhatsApp
                  </label>
                  <input
                    id="contact-wa-message"
                    type="text"
                    value={contactDraft.whatsappDefaultMessage}
                    onChange={(e) =>
                      setContactDraft((prev) => ({
                        ...prev,
                        whatsappDefaultMessage: e.target.value,
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-instagram-handle"
                      className="block text-xs font-medium text-[#D4D4D8]"
                    >
                      Utilizador Instagram
                    </label>
                    <input
                      id="contact-instagram-handle"
                      type="text"
                      value={contactDraft.instagramHandle}
                      onChange={(e) =>
                        setContactDraft((prev) => ({
                          ...prev,
                          instagramHandle: e.target.value,
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-instagram-url"
                      className="block text-xs font-medium text-[#D4D4D8]"
                    >
                      Link do Instagram
                    </label>
                    <input
                      id="contact-instagram-url"
                      type="url"
                      value={contactDraft.instagramUrl}
                      onChange={(e) =>
                        setContactDraft((prev) => ({
                          ...prev,
                          instagramUrl: e.target.value,
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-location"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Disponibilidade e localização
                  </label>
                  <input
                    id="contact-location"
                    type="text"
                    value={contactDraft.locationLabel}
                    onChange={(e) =>
                      setContactDraft((prev) => ({
                        ...prev,
                        locationLabel: e.target.value,
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="border-t border-white/10 pt-5">
                  <p className="text-xs font-medium text-[#D4D4D8]">
                    Redes sociais adicionais (deixe em branco para ocultar)
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {socialsDraft.map((social, idx) => (
                      <div key={social.id}>
                        <label
                          htmlFor={`social-${social.id}`}
                          className="block text-xs font-medium text-[#D4D4D8]"
                        >
                          {social.label}
                        </label>
                        <input
                          id={`social-${social.id}`}
                          type="url"
                          value={social.url ?? ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            setSocialsDraft((prev) =>
                              prev.map((entry, entryIdx) =>
                                entryIdx === idx
                                  ? { ...entry, url: val || null }
                                  : entry
                              )
                            );
                          }}
                          placeholder={`https://${social.id}.com/...`}
                          className={INPUT_CLASS}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end border-t border-white/10 pt-5">
                  <button
                    type="submit"
                    className="liquid-glass-button inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium text-[#F5F5F5]"
                  >
                    <Save className="h-4 w-4 text-white" aria-hidden="true" />
                    <span>Guardar contactos</span>
                  </button>
                </div>
              </form>
            </div>
          </section>
        )}

        {/* ====================================================================
         * ABA 6: IDENTIDADE & RETRATO
         * ==================================================================== */}
        {activeTab === 'identity' && (
          <section className="mt-8">
            <div className="liquid-glass-card rounded-3xl p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-[#F5F5F5]">
                Identidade Editorial &amp; Retrato Oficial
              </h2>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                Personalize os textos principais da capa e a fotografia oficial.
              </p>

              <form
                className="mt-6 space-y-5"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const nextState: PortfolioContentState = {
                    ...content,
                    identity: {
                      ...identityDraft,
                      portrait: {
                        ...identityDraft.portrait,
                        imageUrl: sanitizeMediaUrl(
                          identityDraft.portrait.imageUrl
                        ),
                      },
                    },
                  };
                  await persistSettings(
                    nextState,
                    'Identidade e retrato guardados no Supabase.'
                  );
                }}
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="identity-name"
                      className="block text-xs font-medium text-[#D4D4D8]"
                    >
                      Nome principal
                    </label>
                    <input
                      id="identity-name"
                      type="text"
                      value={identityDraft.name}
                      onChange={(e) =>
                        setIdentityDraft((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="identity-descriptor"
                      className="block text-xs font-medium text-[#D4D4D8]"
                    >
                      Descritor de marca
                    </label>
                    <input
                      id="identity-descriptor"
                      type="text"
                      value={identityDraft.descriptor}
                      onChange={(e) =>
                        setIdentityDraft((prev) => ({
                          ...prev,
                          descriptor: e.target.value,
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="identity-headline"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Frase de destaque (Home)
                  </label>
                  <input
                    id="identity-headline"
                    type="text"
                    value={identityDraft.headline}
                    onChange={(e) =>
                      setIdentityDraft((prev) => ({
                        ...prev,
                        headline: e.target.value,
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label
                    htmlFor="identity-subheadline"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Descrição de apresentação
                  </label>
                  <textarea
                    id="identity-subheadline"
                    rows={3}
                    value={identityDraft.subheadline}
                    onChange={(e) =>
                      setIdentityDraft((prev) => ({
                        ...prev,
                        subheadline: e.target.value,
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="identity-location"
                      className="block text-xs font-medium text-[#D4D4D8]"
                    >
                      País / Localização
                    </label>
                    <input
                      id="identity-location"
                      type="text"
                      value={identityDraft.location}
                      onChange={(e) =>
                        setIdentityDraft((prev) => ({
                          ...prev,
                          location: e.target.value,
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="identity-footer-quote"
                      className="block text-xs font-medium text-[#D4D4D8]"
                    >
                      Frase do rodapé
                    </label>
                    <input
                      id="identity-footer-quote"
                      type="text"
                      value={identityDraft.footerQuote}
                      onChange={(e) =>
                        setIdentityDraft((prev) => ({
                          ...prev,
                          footerQuote: e.target.value,
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <label
                    htmlFor="identity-portrait-url"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Fotografia oficial (Link ou carregamento local)
                  </label>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <input
                      id="identity-portrait-url"
                      type="text"
                      value={identityDraft.portrait.imageUrl ?? ''}
                      onChange={(e) =>
                        setIdentityDraft((prev) => ({
                          ...prev,
                          portrait: {
                            ...prev.portrait,
                            imageUrl: e.target.value || null,
                          },
                        }))
                      }
                      placeholder="https://... ou /assets/..."
                      className="min-w-[220px] flex-1 rounded-xl border border-white/14 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5F5F5] focus:border-white focus:outline-none"
                    />
                    <label className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#D4D4D8] hover:border-white/50 hover:text-[#F5F5F5]">
                      <ImagePlus className="h-4 w-4 text-white" aria-hidden="true" />
                      <span>Carregar imagem</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/avif"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          readImageAsDataUrl(
                            file,
                            (dataUrl) => {
                              setMediaError(null);
                              setIdentityDraft((prev) => ({
                                ...prev,
                                portrait: {
                                  ...prev.portrait,
                                  imageUrl: dataUrl,
                                },
                              }));
                            },
                            setMediaError
                          );
                        }}
                      />
                    </label>
                  </div>
                  {mediaError && (
                    <p role="alert" className="mt-2 text-xs text-red-400">
                      {mediaError}
                    </p>
                  )}
                </div>

                <div className="flex justify-end border-t border-white/10 pt-5">
                  <button
                    type="submit"
                    className="liquid-glass-button inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium text-[#F5F5F5]"
                  >
                    <Save className="h-4 w-4 text-white" aria-hidden="true" />
                    <span>Guardar identidade</span>
                  </button>
                </div>
              </form>
            </div>
          </section>
        )}
      </main>

      {/* ======================================================================
       * MODAL: ADICIONAR / EDITAR ITEM PERSONALIZADO
       * ====================================================================== */}
      {editingCustom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-custom-titulo"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
          onClick={() => setEditingCustom(null)}
        >
          <div
            className="liquid-glass max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2
                id="modal-custom-titulo"
                className="font-serif text-2xl font-semibold text-[#F5F5F5]"
              >
                {editingCustom.id
                  ? 'Editar item personalizado'
                  : 'Novo item personalizado'}
              </h2>
              <button
                type="button"
                onClick={() => setEditingCustom(null)}
                aria-label="Fechar janela de edição"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/14 bg-white/[0.05] text-[#F5F5F5]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form
              className="mt-5 space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                if (!editingCustom.title.trim() || !editingCustom.description.trim()) {
                  setMediaError('Preencha pelo menos o título e a descrição.');
                  return;
                }
                setIsMutating(true);
                setMediaError(null);
                setActionError(null);

                const draftPayload: Omit<CustomContentItem, 'id'> = {
                  title: editingCustom.title.trim(),
                  sectionLabel: editingCustom.sectionLabel.trim() || 'Destaque',
                  description: editingCustom.description.trim(),
                  priceOrValue: editingCustom.priceOrValue?.trim() || null,
                  imageUrl: sanitizeMediaUrl(editingCustom.imageUrl),
                  imageAlt:
                    editingCustom.imageAlt.trim() || editingCustom.title.trim(),
                  videoUrl: sanitizeVideoUrl(editingCustom.videoUrl),
                  ctaLabel: editingCustom.ctaLabel.trim() || 'Saber mais',
                  ctaUrl: sanitizeExternalLinkUrl(editingCustom.ctaUrl),
                };

                const result = editingCustom.id
                  ? await updateSiteItemInSupabase({
                      ...draftPayload,
                      id: editingCustom.id,
                    })
                  : await createSiteItemInSupabase(draftPayload);

                setIsMutating(false);

                if (result.error || !result.data) {
                  setMediaError(
                    result.error ?? 'Erro ao guardar o item no Supabase.'
                  );
                  return;
                }

                onUpdateContent({
                  ...content,
                  customItems: upsertCustomItem(content.customItems, result.data),
                });
                setEditingCustom(null);
                notify(`Item "${result.data.title}" guardado no Supabase.`);
              }}
            >
              <div>
                <label
                  htmlFor="custom-title"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Título *
                </label>
                <input
                  id="custom-title"
                  type="text"
                  required
                  value={editingCustom.title}
                  onChange={(e) =>
                    setEditingCustom({ ...editingCustom, title: e.target.value })
                  }
                  placeholder="Ex: Consultoria de Identidade Visual"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="custom-section"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Categoria / Secção
                  </label>
                  <input
                    id="custom-section"
                    type="text"
                    value={editingCustom.sectionLabel}
                    onChange={(e) =>
                      setEditingCustom({
                        ...editingCustom,
                        sectionLabel: e.target.value,
                      })
                    }
                    placeholder="Ex: Serviços, Produto, Destaque"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label
                    htmlFor="custom-price"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Preço / Valor (opcional)
                  </label>
                  <input
                    id="custom-price"
                    type="text"
                    value={editingCustom.priceOrValue ?? ''}
                    onChange={(e) =>
                      setEditingCustom({
                        ...editingCustom,
                        priceOrValue: e.target.value || null,
                      })
                    }
                    placeholder="Ex: 50.000 Kz ou Sob consulta"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="custom-description"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Descrição *
                </label>
                <textarea
                  id="custom-description"
                  required
                  rows={3}
                  value={editingCustom.description}
                  onChange={(e) =>
                    setEditingCustom({
                      ...editingCustom,
                      description: e.target.value,
                    })
                  }
                  placeholder="Descreva o conteúdo, produto ou secção..."
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="custom-image-url"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Link da imagem ou upload
                </label>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <input
                    id="custom-image-url"
                    type="text"
                    value={editingCustom.imageUrl ?? ''}
                    onChange={(e) =>
                      setEditingCustom({
                        ...editingCustom,
                        imageUrl: e.target.value || null,
                      })
                    }
                    placeholder="https://... (opcional)"
                    className="min-w-[180px] flex-1 rounded-xl border border-white/14 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5F5F5] focus:border-white focus:outline-none"
                  />
                  <label className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#D4D4D8] hover:border-white/50">
                    <ImagePlus className="h-4 w-4 text-white" aria-hidden="true" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        readImageAsDataUrl(
                          file,
                          (url) => {
                            setMediaError(null);
                            setEditingCustom((prev) =>
                              prev ? { ...prev, imageUrl: url } : null
                            );
                          },
                          setMediaError
                        );
                      }}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label
                  htmlFor="custom-video-url"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Vídeo ultra-leve (.webm / .mp4, 100KB–2MB) — opcional
                </label>
                <input
                  id="custom-video-url"
                  type="text"
                  value={editingCustom.videoUrl ?? ''}
                  onChange={(e) =>
                    setEditingCustom({
                      ...editingCustom,
                      videoUrl: e.target.value || null,
                    })
                  }
                  placeholder="https://.../loop.webm ou /videos/demo.mp4 (vazio = animação em código)"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="custom-cta-label"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Texto do botão (opcional)
                  </label>
                  <input
                    id="custom-cta-label"
                    type="text"
                    value={editingCustom.ctaLabel}
                    onChange={(e) =>
                      setEditingCustom({
                        ...editingCustom,
                        ctaLabel: e.target.value,
                      })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label
                    htmlFor="custom-cta-url"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Link de destino (opcional)
                  </label>
                  <input
                    id="custom-cta-url"
                    type="text"
                    value={editingCustom.ctaUrl ?? ''}
                    onChange={(e) =>
                      setEditingCustom({
                        ...editingCustom,
                        ctaUrl: e.target.value || null,
                      })
                    }
                    placeholder="https://wa.me/..."
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              {mediaError && (
                <p role="alert" className="text-xs text-red-400">
                  {mediaError}
                </p>
              )}

              <div className="flex justify-end gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingCustom(null)}
                  className="rounded-full border border-white/14 px-5 py-2 text-xs font-medium text-[#D4D4D8]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="liquid-glass-button inline-flex items-center gap-2 rounded-full px-6 py-2 text-xs font-medium text-[#F5F5F5]"
                >
                  <Save className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                  <span>Guardar item</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================================
       * MODAL: ADICIONAR / EDITAR PROJETO
       * ====================================================================== */}
      {editingProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-edit-project-titulo"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
          onClick={() => setEditingProject(null)}
        >
          <div
            className="liquid-glass max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2
                id="modal-edit-project-titulo"
                className="font-serif text-2xl font-semibold text-[#F5F5F5]"
              >
                {editingProject.id ? 'Editar projeto' : 'Novo projeto'}
              </h2>
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                aria-label="Fechar janela de projeto"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/14 bg-white/[0.05] text-[#F5F5F5]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form
              className="mt-5 space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                if (!editingProject.title.trim()) {
                  setMediaError('Indique o título do projeto.');
                  return;
                }
                const cleanImg = sanitizeMediaUrl(editingProject.imageUrl);
                const nextProject: ProjectItem = {
                  ...editingProject,
                  id:
                    editingProject.id ||
                    createSlugId('proj', editingProject.title),
                  title: editingProject.title.trim(),
                  category: editingProject.category.trim() || 'Produto Digital',
                  statusLabel:
                    editingProject.statusLabel.trim() || 'Em desenvolvimento',
                  priceOrValue: editingProject.priceOrValue?.trim() || null,
                  shortDescription: editingProject.shortDescription.trim(),
                  fullDescription:
                    editingProject.fullDescription.trim() ||
                    editingProject.shortDescription.trim(),
                  objective:
                    editingProject.objective.trim() ||
                    'Construir experiência digital com identidade e clareza.',
                  imageUrl: cleanImg,
                  imageAlt:
                    editingProject.imageAlt.trim() || editingProject.title.trim(),
                  videoUrl: sanitizeVideoUrl(editingProject.videoUrl),
                  gallery: cleanImg
                    ? editingProject.gallery.length > 0
                      ? editingProject.gallery.map((g, i) =>
                          i === 0 ? { ...g, url: cleanImg } : g
                        )
                      : [
                          {
                            url: cleanImg,
                            alt: editingProject.title.trim(),
                            caption: editingProject.title.trim(),
                          },
                        ]
                    : editingProject.gallery,
                  externalUrl: sanitizeExternalLinkUrl(
                    editingProject.externalUrl
                  ),
                };
                const saved = await persistSettings(
                  {
                    ...content,
                    projects: upsertProject(content.projects, nextProject),
                  },
                  `Projeto "${nextProject.title}" guardado no Supabase.`
                );
                if (saved) setEditingProject(null);
              }}
            >
              <div>
                <label
                  htmlFor="proj-title"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Título do projeto *
                </label>
                <input
                  id="proj-title"
                  type="text"
                  required
                  value={editingProject.title}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      title: e.target.value,
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="proj-category"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Categoria
                  </label>
                  <input
                    id="proj-category"
                    type="text"
                    value={editingProject.category}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        category: e.target.value,
                      })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label
                    htmlFor="proj-status"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Estado
                  </label>
                  <input
                    id="proj-status"
                    type="text"
                    value={editingProject.statusLabel}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        statusLabel: e.target.value,
                      })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label
                    htmlFor="proj-price"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Preço / Valor (opcional)
                  </label>
                  <input
                    id="proj-price"
                    type="text"
                    value={editingProject.priceOrValue ?? ''}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        priceOrValue: e.target.value || null,
                      })
                    }
                    placeholder="Opcional"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="proj-short-desc"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Descrição curta *
                </label>
                <textarea
                  id="proj-short-desc"
                  rows={2}
                  required
                  value={editingProject.shortDescription}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      shortDescription: e.target.value,
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="proj-full-desc"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Descrição completa
                </label>
                <textarea
                  id="proj-full-desc"
                  rows={3}
                  value={editingProject.fullDescription}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      fullDescription: e.target.value,
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="proj-objective"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Objetivo
                </label>
                <input
                  id="proj-objective"
                  type="text"
                  value={editingProject.objective}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      objective: e.target.value,
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="proj-image"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Imagem (Link ou upload)
                </label>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <input
                    id="proj-image"
                    type="text"
                    value={editingProject.imageUrl ?? ''}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        imageUrl: e.target.value || null,
                      })
                    }
                    placeholder="https://..."
                    className="min-w-[180px] flex-1 rounded-xl border border-white/14 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5F5F5] focus:border-white focus:outline-none"
                  />
                  <label className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#D4D4D8] hover:border-white/50">
                    <ImagePlus className="h-4 w-4 text-white" aria-hidden="true" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        readImageAsDataUrl(
                          file,
                          (url) => {
                            setMediaError(null);
                            setEditingProject((prev) =>
                              prev ? { ...prev, imageUrl: url } : null
                            );
                          },
                          setMediaError
                        );
                      }}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label
                  htmlFor="proj-video-url"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Vídeo ultra-leve (.webm / .mp4, 100KB–2MB) — opcional
                </label>
                <input
                  id="proj-video-url"
                  type="text"
                  value={editingProject.videoUrl ?? ''}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      videoUrl: e.target.value || null,
                    })
                  }
                  placeholder="https://.../loop.webm ou /videos/demo.mp4 (vazio = animação em código)"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="proj-ext-url"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Link externo do projeto (opcional)
                </label>
                <input
                  id="proj-ext-url"
                  type="url"
                  value={editingProject.externalUrl ?? ''}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      externalUrl: e.target.value || null,
                    })
                  }
                  placeholder="https://..."
                  className={INPUT_CLASS}
                />
              </div>

              {mediaError && (
                <p role="alert" className="text-xs text-red-400">
                  {mediaError}
                </p>
              )}

              <div className="flex justify-end gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="rounded-full border border-white/14 px-5 py-2 text-xs font-medium text-[#D4D4D8]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="liquid-glass-button inline-flex items-center gap-2 rounded-full px-6 py-2 text-xs font-medium text-[#F5F5F5]"
                >
                  <Save className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                  <span>Guardar projeto</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================================
       * MODAL: ADICIONAR / EDITAR PUBLICAÇÃO
       * ====================================================================== */}
      {editingPublication && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-edit-pub-titulo"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
          onClick={() => setEditingPublication(null)}
        >
          <div
            className="liquid-glass max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2
                id="modal-edit-pub-titulo"
                className="font-serif text-2xl font-semibold text-[#F5F5F5]"
              >
                {editingPublication.id
                  ? 'Editar publicação'
                  : 'Nova publicação'}
              </h2>
              <button
                type="button"
                onClick={() => setEditingPublication(null)}
                aria-label="Fechar janela de publicação"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/14 bg-white/[0.05] text-[#F5F5F5]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form
              className="mt-5 space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                if (!editingPublication.title.trim()) {
                  setMediaError('Indique o título da publicação.');
                  return;
                }
                const nextPub: PublicationItem = {
                  ...editingPublication,
                  id:
                    editingPublication.id ||
                    createSlugId('pub', editingPublication.title),
                  title: editingPublication.title.trim(),
                  category: editingPublication.category.trim() || 'Filosofia',
                  formatLabel:
                    editingPublication.formatLabel.trim() || 'Ensaio & Reflexão',
                  excerpt: editingPublication.excerpt.trim(),
                  coverImageUrl: sanitizeMediaUrl(
                    editingPublication.coverImageUrl
                  ),
                  coverImageAlt:
                    editingPublication.coverImageAlt.trim() ||
                    editingPublication.title.trim(),
                  bodyParagraphs: editingPublication.bodyParagraphs.filter((p) =>
                    p.trim()
                  ),
                  keyQuestions: editingPublication.keyQuestions.filter((q) =>
                    q.trim()
                  ),
                };
                const saved = await persistSettings(
                  {
                    ...content,
                    publications: upsertPublication(
                      content.publications,
                      nextPub
                    ),
                  },
                  `Publicação "${nextPub.title}" guardada no Supabase.`
                );
                if (saved) setEditingPublication(null);
              }}
            >
              <div>
                <label
                  htmlFor="pub-title"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Título *
                </label>
                <input
                  id="pub-title"
                  type="text"
                  required
                  value={editingPublication.title}
                  onChange={(e) =>
                    setEditingPublication({
                      ...editingPublication,
                      title: e.target.value,
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="pub-category"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Categoria
                  </label>
                  <input
                    id="pub-category"
                    type="text"
                    value={editingPublication.category}
                    onChange={(e) =>
                      setEditingPublication({
                        ...editingPublication,
                        category: e.target.value,
                      })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label
                    htmlFor="pub-format"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Formato
                  </label>
                  <input
                    id="pub-format"
                    type="text"
                    value={editingPublication.formatLabel}
                    onChange={(e) =>
                      setEditingPublication({
                        ...editingPublication,
                        formatLabel: e.target.value,
                      })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="pub-excerpt"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Resumo
                </label>
                <textarea
                  id="pub-excerpt"
                  rows={2}
                  value={editingPublication.excerpt}
                  onChange={(e) =>
                    setEditingPublication({
                      ...editingPublication,
                      excerpt: e.target.value,
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="pub-body"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Corpo do texto (separe parágrafos com uma linha em branco)
                </label>
                <textarea
                  id="pub-body"
                  rows={4}
                  value={editingPublication.bodyParagraphs.join('\n\n')}
                  onChange={(e) =>
                    setEditingPublication({
                      ...editingPublication,
                      bodyParagraphs: e.target.value.split(/\n\s*\n/),
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="pub-cover"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Imagem de capa (Link ou upload)
                </label>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <input
                    id="pub-cover"
                    type="text"
                    value={editingPublication.coverImageUrl ?? ''}
                    onChange={(e) =>
                      setEditingPublication({
                        ...editingPublication,
                        coverImageUrl: e.target.value || null,
                      })
                    }
                    className="min-w-[180px] flex-1 rounded-xl border border-white/14 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5F5F5] focus:border-white focus:outline-none"
                  />
                  <label className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#D4D4D8] hover:border-white/50">
                    <ImagePlus className="h-4 w-4 text-white" aria-hidden="true" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        readImageAsDataUrl(
                          file,
                          (url) => {
                            setMediaError(null);
                            setEditingPublication((prev) =>
                              prev ? { ...prev, coverImageUrl: url } : null
                            );
                          },
                          setMediaError
                        );
                      }}
                    />
                  </label>
                </div>
              </div>

              {mediaError && (
                <p role="alert" className="text-xs text-red-400">
                  {mediaError}
                </p>
              )}

              <div className="flex justify-end gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingPublication(null)}
                  className="rounded-full border border-white/14 px-5 py-2 text-xs font-medium text-[#D4D4D8]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="liquid-glass-button inline-flex items-center gap-2 rounded-full px-6 py-2 text-xs font-medium text-[#F5F5F5]"
                >
                  <Save className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                  <span>Guardar publicação</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================================
       * MODAL: ADICIONAR / EDITAR COMPETÊNCIA
       * ====================================================================== */}
      {editingSkill && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-edit-skill-titulo"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
          onClick={() => setEditingSkill(null)}
        >
          <div
            className="liquid-glass max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2
                id="modal-edit-skill-titulo"
                className="font-serif text-2xl font-semibold text-[#F5F5F5]"
              >
                {editingSkill.previousTitle
                  ? 'Editar competência'
                  : 'Nova competência'}
              </h2>
              <button
                type="button"
                onClick={() => setEditingSkill(null)}
                aria-label="Fechar janela de competência"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/14 bg-white/[0.05] text-[#F5F5F5]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form
              className="mt-5 space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                if (!editingSkill.item.title.trim()) return;
                const nextSkill: SkillDomain = {
                  ...editingSkill.item,
                  title: editingSkill.item.title.trim(),
                  category:
                    editingSkill.item.category.trim() || 'Criação & Design',
                  summary: editingSkill.item.summary.trim(),
                  approach: editingSkill.item.approach.trim(),
                  focusMarkers: editingSkill.item.focusMarkers.filter((m) =>
                    m.trim()
                  ),
                };
                const saved = await persistSettings(
                  {
                    ...content,
                    skills: upsertSkill(
                      content.skills,
                      nextSkill,
                      editingSkill.previousTitle
                    ),
                  },
                  `Competência "${nextSkill.title}" guardada no Supabase.`
                );
                if (saved) setEditingSkill(null);
              }}
            >
              <div>
                <label
                  htmlFor="skill-title"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Título *
                </label>
                <input
                  id="skill-title"
                  type="text"
                  required
                  value={editingSkill.item.title}
                  onChange={(e) =>
                    setEditingSkill({
                      ...editingSkill,
                      item: { ...editingSkill.item, title: e.target.value },
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="skill-category"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Categoria
                  </label>
                  <input
                    id="skill-category"
                    type="text"
                    value={editingSkill.item.category}
                    onChange={(e) =>
                      setEditingSkill({
                        ...editingSkill,
                        item: {
                          ...editingSkill.item,
                          category: e.target.value,
                        },
                      })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label
                    htmlFor="skill-icon"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Ícone
                  </label>
                  <select
                    id="skill-icon"
                    value={editingSkill.item.iconKey}
                    onChange={(e) =>
                      setEditingSkill({
                        ...editingSkill,
                        item: {
                          ...editingSkill.item,
                          iconKey: e.target.value as SkillIconKey,
                        },
                      })
                    }
                    className={INPUT_CLASS}
                  >
                    <option value="design">Design</option>
                    <option value="web">Desenvolvimento Web</option>
                    <option value="tech">Tecnologia</option>
                    <option value="creativity">Criatividade</option>
                    <option value="research">Investigação</option>
                    <option value="communication">Comunicação</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="skill-summary"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Descrição
                </label>
                <textarea
                  id="skill-summary"
                  rows={3}
                  value={editingSkill.item.summary}
                  onChange={(e) =>
                    setEditingSkill({
                      ...editingSkill,
                      item: { ...editingSkill.item, summary: e.target.value },
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="skill-approach"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Aplicação prática
                </label>
                <input
                  id="skill-approach"
                  type="text"
                  value={editingSkill.item.approach}
                  onChange={(e) =>
                    setEditingSkill({
                      ...editingSkill,
                      item: { ...editingSkill.item, approach: e.target.value },
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="skill-markers"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Focos (separados por vírgula)
                </label>
                <input
                  id="skill-markers"
                  type="text"
                  value={editingSkill.item.focusMarkers.join(', ')}
                  onChange={(e) =>
                    setEditingSkill({
                      ...editingSkill,
                      item: {
                        ...editingSkill.item,
                        focusMarkers: e.target.value
                          .split(',')
                          .map((s) => s.trim()),
                      },
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingSkill(null)}
                  className="rounded-full border border-white/14 px-5 py-2 text-xs font-medium text-[#D4D4D8]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="liquid-glass-button inline-flex items-center gap-2 rounded-full px-6 py-2 text-xs font-medium text-[#F5F5F5]"
                >
                  <Save className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                  <span>Guardar</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================================
       * JANELA DE CONFIRMAÇÃO DE EXCLUSÃO / REPOSIÇÃO
       * ====================================================================== */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-confirm-delete-titulo"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="liquid-glass w-full max-w-md rounded-3xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-red-400/35 bg-red-500/12 text-red-300">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2
                  id="modal-confirm-delete-titulo"
                  className="font-serif text-xl font-semibold text-[#F5F5F5]"
                >
                  {deleteTarget.kind === 'reset'
                    ? 'Repor conteúdo original?'
                    : 'Confirmar exclusão'}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {deleteTarget.kind === 'reset'
                    ? 'As configurações padrão (contactos, identidade e secções base) serão repostas no Supabase.'
                    : `Tem a certeza de que pretende apagar "${deleteTarget.label}"? Esta ação não pode ser anulada.`}
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={isMutating}
                onClick={() => setDeleteTarget(null)}
                className="rounded-full border border-white/15 px-5 py-2 text-xs font-medium text-[#D4D4D8] hover:border-white/30"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={isMutating}
                onClick={() => void confirmDelete()}
                className="inline-flex items-center gap-2 rounded-full border border-red-400/45 bg-red-500/20 px-5 py-2 text-xs font-medium text-red-100 transition-colors hover:bg-red-500/35 disabled:opacity-60"
              >
                {isMutating && (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                )}
                <span>
                  {deleteTarget.kind === 'reset'
                    ? 'Confirmar reposição'
                    : 'Confirmar exclusão'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
