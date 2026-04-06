import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  CalendarIcon,
  BellIcon,
  VideoIcon,
  DollarIcon,
  BookIcon,
  UsersIcon,
  CheckIcon,
  StarIcon,
  ArrowRightIcon,
  PlayIcon,
  ShieldCheckIcon,
  HeadphonesIcon,
  AwardIcon,
} from '@/icons';

const features = [
  {
    icon: CalendarIcon,
    title: 'Agendamento Inteligente',
    description: 'Calendário interativo para gerenciar disponibilidade e permitir que alunos reservem horários facilmente.',
  },
  {
    icon: BellIcon,
    title: 'Notificações Automáticas',
    description: 'Sistema de alertas para horários liberados, lembretes de aulas e notificações importantes.',
  },
  {
    icon: VideoIcon,
    title: 'Sala de Aula Virtual',
    description: 'Ambiente integrado com vídeo, áudio, compartilhamento de tela e quadro branco virtual.',
  },
  {
    icon: DollarIcon,
    title: 'Gestão Financeira',
    description: 'Acompanhe ganhos, gerencie pagamentos e emita relatórios financeiros completos.',
  },
  {
    icon: BookIcon,
    title: 'Materiais Didáticos',
    description: 'Organize e compartilhe apostilas, vídeos e documentos com seus alunos.',
  },
  {
    icon: UsersIcon,
    title: 'Gestão de Alunos',
    description: 'Administre perfis, histórico de aulas e progresso de cada aluno.',
  },
];

const steps = [
  {
    number: '01',
    title: 'Crie sua Conta',
    description: 'Cadastre-se gratuitamente e configure seu perfil de professor em poucos minutos.',
  },
  {
    number: '02',
    title: 'Configure sua Agenda',
    description: 'Defina seus horários disponíveis e o valor das suas aulas.',
  },
  {
    number: '03',
    title: 'Convide seus Alunos',
    description: 'Compartilhe seu link personalizado e receba agendamentos.',
  },
  {
    number: '04',
    title: 'Dê suas Aulas',
    description: 'Use a sala de aula virtual integrada e gerencie tudo em um só lugar.',
  },
];

const plans = [
  {
    name: 'Básico',
    price: 'Grátis',
    description: 'Para professores iniciantes',
    features: [
      'Até 10 alunos',
      'Agendamento básico',
      'Sala de aula virtual',
      'Relatórios simples',
    ],
    cta: 'Começar Grátis',
    highlighted: false,
  },
  {
    name: 'Profissional',
    price: 'R$ 49',
    period: '/mês',
    description: 'Para professores em crescimento',
    features: [
      'Alunos ilimitados',
      'Agendamento avançado',
      'Sala de aula premium',
      'Relatórios completos',
      'Notificações automáticas',
      'Suporte prioritário',
    ],
    cta: 'Começar Agora',
    highlighted: true,
  },
  {
    name: 'Escola',
    price: 'R$ 149',
    period: '/mês',
    description: 'Para equipes e escolas',
    features: [
      'Múltiplos professores',
      'Painel administrativo',
      'Relatórios avançados',
      'API de integração',
      'Marca personalizada',
      'Suporte dedicado',
    ],
    cta: 'Falar com Vendas',
    highlighted: false,
  },
];

const testimonials = [
  {
    name: 'Prof. Carlos Eduardo',
    role: 'Professor de Matemática',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    content: 'O EduConnect transformou minha forma de dar aulas. Agora consigo gerenciar todos os meus alunos e aulas em um só lugar.',
    rating: 5,
  },
  {
    name: 'Profa. Ana Beatriz',
    role: 'Professora de Inglês',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    content: 'A sala de aula virtual é incrível! Meus alunos adoram a qualidade do vídeo e as ferramentas interativas.',
    rating: 5,
  },
  {
    name: 'Prof. Roberto Almeida',
    role: 'Professor de Física',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    content: 'Finalmente uma plataforma que entende as necessidades dos professores autônomos. Recomendo!',
    rating: 5,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                A plataforma completa para{' '}
                <span className="gradient-text">professores autônomos</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Gerencie suas aulas, alunos e finanças em um só lugar. Agende, ensine e cresça
                com a ferramenta mais completa do mercado.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/register" className="btn-gradient text-center">
                  Começar Gratuitamente
                  <ArrowRightIcon className="inline-block ml-2" size={20} />
                </Link>
                <button className="btn-outline flex items-center justify-center gap-2">
                  <PlayIcon size={20} />
                  Ver Demonstração
                </button>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary-500">5000+</p>
                  <p className="text-sm text-gray-500">Professores</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary-500">50k+</p>
                  <p className="text-sm text-gray-500">Aulas realizadas</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary-500">4.9</p>
                  <p className="text-sm text-gray-500">Avaliação</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop"
                  alt="Professores usando a plataforma"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                  priority
                />
              </div>
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary-200 rounded-full filter blur-3xl opacity-30"></div>
              <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-secondary-200 rounded-full filter blur-3xl opacity-30"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Tudo que você precisa para{' '}
              <span className="gradient-text">ensinar com excelência</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Recursos completos para gerenciar sua carreira como professor autônomo
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card group hover:border-primary-200 border border-transparent"
              >
                <div className="w-14 h-14 bg-gradient-primary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Como <span className="gradient-text">funciona</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comece a usar em poucos minutos e transforme sua forma de ensinar
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="text-6xl font-bold text-primary-100 mb-4">{step.number}</div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 right-0 w-full h-0.5 bg-gradient-to-r from-primary-200 to-transparent transform translate-x-1/2"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Preview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=800&h=600&fit=crop"
                  alt="Dashboard da plataforma"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold">
                Dashboard <span className="gradient-text">intuitivo e poderoso</span>
              </h2>
              <p className="text-xl text-gray-600">
                Visualize todas as informações importantes em um só lugar. Acompanhe seus ganhos,
                próximas aulas e desempenho de forma clara e objetiva.
              </p>
              <ul className="space-y-4">
                {[
                  'Visão geral das suas métricas',
                  'Agenda semanal interativa',
                  'Relatórios financeiros em tempo real',
                  'Notificações e lembretes inteligentes',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckIcon className="text-green-600" size={16} />
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/register" className="btn-gradient inline-flex mt-4">
                Experimentar Agora
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Planos que <span className="gradient-text">cabem no seu bolso</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Escolha o plano ideal para o seu momento e cresça com a gente
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`card relative ${
                  plan.highlighted
                    ? 'border-2 border-primary-500 scale-105'
                    : 'border border-gray-200'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-primary text-white text-sm font-semibold px-4 py-1 rounded-full">
                    Mais Popular
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                  <div className="flex items-end justify-center gap-1">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    {plan.period && <span className="text-gray-500">{plan.period}</span>}
                  </div>
                  <p className="text-gray-500 text-sm mt-2">{plan.description}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2">
                      <CheckIcon className="text-green-500" size={20} />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/register"
                  className={`block text-center py-3 rounded-lg font-semibold transition-all ${
                    plan.highlighted
                      ? 'btn-gradient'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              O que nossos <span className="gradient-text">professores dizem</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Milhares de professores já transformaram suas carreiras com o EduConnect
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <StarIcon key={i} className="text-yellow-400" size={20} />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">&quot;{testimonial.content}&quot;</p>
                <div className="flex items-center gap-3">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="rounded-full"
                  />
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <ShieldCheckIcon className="text-primary-500" size={32} />
              </div>
              <h3 className="font-semibold mb-2">Segurança Garantida</h3>
              <p className="text-gray-600 text-sm">Seus dados protegidos com criptografia de ponta</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <HeadphonesIcon className="text-primary-500" size={32} />
              </div>
              <h3 className="font-semibold mb-2">Suporte 24/7</h3>
              <p className="text-gray-600 text-sm">Equipe dedicada para ajudar quando precisar</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <AwardIcon className="text-primary-500" size={32} />
              </div>
              <h3 className="font-semibold mb-2">Satisfação Garantida</h3>
              <p className="text-gray-600 text-sm">30 dias para testar ou seu dinheiro de volta</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Pronto para transformar sua forma de ensinar?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Junte-se a milhares de professores que já estão usando o EduConnect
          </p>
          <Link href="/register" className="btn-gradient bg-white text-primary-600 hover:bg-gray-100">
            Criar Conta Gratuita
            <ArrowRightIcon className="inline-block ml-2" size={20} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
