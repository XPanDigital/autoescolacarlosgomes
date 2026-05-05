import React, { useState, useEffect } from 'react';
import { 
  Car, Menu, X, ChevronRight, Star, ShieldCheck, 
  FileText, Bike, CheckCircle2, Instagram, MapPin, Phone, Clock 
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#fafafa] text-zinc-900 font-sans selection:bg-amber-200 selection:text-zinc-900">
      {/* Navbar */}
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
          scrolled 
            ? 'bg-white/80 backdrop-blur-xl border-zinc-200/50 shadow-sm py-3' 
            : 'bg-transparent border-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center shadow-md">
                        <Car className="text-amber-400 w-6 h-6" />
                    </div>
                    <span className="font-display font-bold text-xl tracking-tight text-zinc-900">
                        Auto Escola <span className="text-amber-500">Carlos Gomes</span>
                    </span>
                </div>
                
                <div className="hidden md:flex items-center gap-8">
                    <a href="#servicos" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors">Serviços</a>
                    <a href="#diferenciais" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors">Por Que Nós?</a>
                    <a href="#avaliacoes" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors">Avaliações</a>
                    <a 
                      href="https://wa.me/5519999999999" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center justify-center px-6 py-2.5 bg-zinc-900 text-white text-sm font-medium rounded-full hover:bg-zinc-800 transition-all active:scale-95 shadow-sm hover:shadow-md"
                    >
                        Falar no WhatsApp
                    </a>
                </div>

                <button 
                  onClick={() => setIsMenuOpen(!isMenuOpen)} 
                  className="md:hidden p-2 text-zinc-900 active:bg-zinc-100 rounded-lg transition-colors"
                  aria-label="Menu"
                >
                    {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>
        </div>

        {/* Mobile menu */}
        <div 
          className={`absolute top-full left-0 w-full bg-white border-b border-zinc-200 px-4 py-6 shadow-xl flex flex-col gap-4 md:hidden transition-all duration-300 origin-top ${
            isMenuOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'
          }`}
        >
            <a href="#servicos" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-zinc-600 p-2 hover:bg-zinc-50 rounded-lg">Serviços</a>
            <a href="#diferenciais" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-zinc-600 p-2 hover:bg-zinc-50 rounded-lg">Por Que Nós?</a>
            <a href="#avaliacoes" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-zinc-600 p-2 hover:bg-zinc-50 rounded-lg">Avaliações</a>
            <a href="https://wa.me/5519999999999" className="mt-2 inline-flex items-center justify-center px-5 py-3 bg-amber-400 text-zinc-900 text-base font-semibold rounded-xl active:scale-95 transition-transform">
                Matricule-se Agora
            </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-100/40 via-zinc-50 to-zinc-50 -z-10"></div>
          
          {/* Subtle grid background */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.015] mix-blend-overlay -z-10"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                  
                  <div className="max-w-2xl animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150 fill-mode-both">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100/60 border border-amber-200/60 text-amber-800 text-sm font-semibold mb-6 shadow-sm">
                          <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                          </span>
                          Matrículas Abertas em Hortolândia
                      </div>
                      <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-zinc-900 leading-[1.05] tracking-tight mb-6">
                          Sua independência <br/>
                          <span className="text-zinc-400">começa na</span> <br/>
                          direção certa.
                      </h1>
                      <p className="text-lg md:text-xl text-zinc-600 mb-8 max-w-lg leading-relaxed font-light">
                          Tradição, metodologia moderna e instrutores credenciados pelo Detran para você conquistar sua CNH com segurança e agilidade.
                      </p>
                      
                      <div className="flex flex-col sm:flex-row gap-4">
                          <a href="https://wa.me/5519999999999" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-zinc-900 text-white text-base font-semibold rounded-full hover:bg-zinc-800 transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-lg hover:shadow-xl">
                              Quero Tirar Minha CNH
                              <ChevronRight className="w-5 h-5" />
                          </a>
                          <a href="#servicos" className="inline-flex items-center justify-center px-8 py-4 bg-white text-zinc-900 border border-zinc-200 text-base font-medium rounded-full hover:bg-zinc-50 transition-all hover:border-zinc-300">
                              Conheça os Serviços
                          </a>
                      </div>

                      <div className="mt-12 flex items-center gap-6">
                          <div className="flex -space-x-3">
                              <div className="w-10 h-10 rounded-full border-2 border-white bg-zinc-200 overflow-hidden shadow-sm"><img src="https://i.pravatar.cc/100?img=11" alt="Aluno" className="w-full h-full object-cover"/></div>
                              <div className="w-10 h-10 rounded-full border-2 border-white bg-zinc-200 overflow-hidden shadow-sm"><img src="https://i.pravatar.cc/100?img=12" alt="Aluno" className="w-full h-full object-cover"/></div>
                              <div className="w-10 h-10 rounded-full border-2 border-white bg-zinc-200 overflow-hidden shadow-sm"><img src="https://i.pravatar.cc/100?img=13" alt="Aluno" className="w-full h-full object-cover"/></div>
                              <div className="w-10 h-10 rounded-full border-2 border-white bg-zinc-200 overflow-hidden shadow-sm"><img src="https://i.pravatar.cc/100?img=14" alt="Aluno" className="w-full h-full object-cover"/></div>
                          </div>
                          <div className="flex flex-col">
                              <div className="flex items-center gap-1 text-amber-500">
                                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                              </div>
                              <span className="text-sm font-medium text-zinc-600 mt-0.5 text-balance">Centenas de alunos aprovados</span>
                          </div>
                      </div>
                  </div>

                  {/* Right visual composition */}
                  <div className="relative lg:h-[600px] flex items-center justify-center animate-in fade-in zoom-in-95 duration-1000 delay-300 fill-mode-both">
                      <div className="absolute inset-0 bg-zinc-200 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl">
                          <img 
                            src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop" 
                            alt="Pessoa dirigindo sorrindo" 
                            className="w-full h-full object-cover opacity-90 mix-blend-multiply hover:scale-105 transition-transform duration-1000"
                          />
                          <div className="absolute inset-0 bg-gradient-to-tr from-zinc-900/60 via-transparent to-transparent"></div>
                      </div>
                      
                      {/* Floating Glass Card */}
                      <div className="absolute -bottom-6 -left-4 md:bottom-10 md:-left-10 bg-white/95 backdrop-blur-xl p-5 md:p-6 rounded-2xl shadow-2xl border border-white/50 max-w-[260px] animate-in fade-in slide-in-from-bottom-8 duration-700 delay-700 fill-mode-both">
                          <div className="flex items-center gap-4 mb-3">
                              <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                                  <ShieldCheck className="w-6 h-6" />
                              </div>
                              <div>
                                  <h3 className="font-display font-bold text-zinc-900 leading-tight">Alto índice de<br/>Aprovação</h3>
                              </div>
                          </div>
                          <p className="text-sm text-zinc-600 font-light leading-relaxed">Metodologia focada na sua segurança e preparo para o exame prático.</p>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Services */}
      <section id="servicos" className="py-24 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-5xl font-display font-bold text-zinc-900 mb-4 tracking-tight">Nossos Serviços</h2>
                  <p className="text-lg text-zinc-600 max-w-2xl mx-auto font-light">Oferecemos treinamento completo para cada etapa da sua jornada como motorista.</p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                  {/* Service 1 */}
                  <div className="p-8 rounded-[2rem] bg-zinc-900 border border-zinc-800 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col group hover:-translate-y-1">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 bg-zinc-800 text-white shadow-inner">
                          <Car className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-display font-bold mb-3 text-white">Primeira CNH (Carro e Moto)</h3>
                      <p className="text-zinc-400 font-light leading-relaxed">Tire sua habilitação nas categorias A, B ou AB com veículos revisados e confortáveis.</p>
                      <div className="mt-auto pt-8">
                          <a href="https://wa.me/5519999999999" className="inline-flex items-center gap-1 font-semibold text-sm text-amber-400 hover:text-amber-300 transition-colors group-hover:gap-2">
                              Saiba mais <ChevronRight className="w-4 h-4" />
                          </a>
                      </div>
                  </div>
                  {/* Service 2 */}
                  <div className="p-8 rounded-[2rem] bg-white border border-zinc-200/80 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 bg-amber-50 text-amber-600 shadow-sm border border-amber-100">
                          <FileText className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-display font-bold mb-3 text-zinc-900">Adição de Categoria</h3>
                      <p className="text-zinc-600 font-light leading-relaxed">Evolua sua carteira para dirigir outros tipos de veículos com instrutores especializados.</p>
                      <div className="mt-auto pt-8">
                          <a href="https://wa.me/5519999999999" className="inline-flex items-center gap-1 font-semibold text-sm text-zinc-900 hover:text-amber-600 transition-colors group-hover:gap-2">
                              Saiba mais <ChevronRight className="w-4 h-4" />
                          </a>
                      </div>
                  </div>
                  {/* Service 3 */}
                  <div className="p-8 rounded-[2rem] bg-amber-400 border border-amber-300 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 bg-amber-300/50 text-zinc-900 shadow-sm border border-amber-300">
                          <Bike className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-display font-bold mb-3 text-zinc-900">Aulas para Habilitados</h3>
                      <p className="text-zinc-800 font-medium leading-relaxed">Tem CNH mas tem medo de dirigir? Nossos instrutores ajudam você a perder o medo com acompanhamento personalizado.</p>
                      <div className="mt-auto pt-8">
                          <a href="https://wa.me/5519999999999" className="inline-flex items-center gap-1 font-bold text-sm text-zinc-900 hover:text-zinc-700 transition-colors group-hover:gap-2">
                              Saiba mais <ChevronRight className="w-4 h-4" />
                          </a>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Features */}
      <section id="diferenciais" className="py-24 bg-zinc-50 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                  <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-200/50 text-zinc-600 text-xs font-semibold uppercase tracking-wider mb-6">
                        Por que nos escolher
                      </div>
                      <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-zinc-900 mb-6 tracking-tight">
                          A melhor estrutura <br/> para o seu <span className="text-amber-500">aprendizado</span>.
                      </h2>
                      <p className="text-lg text-zinc-600 mb-10 font-light leading-relaxed">
                          Não somos apenas uma autoescola. Somos um centro de formação de condutores com tradição, focado na excelência e em resultados.
                      </p>

                      <ul className="space-y-8">
                          <li className="flex gap-4 group">
                              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-1 transition-transform group-hover:scale-110">
                                  <CheckCircle2 className="w-5 h-5 text-amber-600" />
                              </div>
                              <div>
                                  <h4 className="font-display font-bold text-zinc-900 text-lg">Frota Revisada</h4>
                                  <p className="text-zinc-600 mt-1 font-light leading-relaxed">Veículos que garantem seu conforto e segurança durante todas as aulas práticas.</p>
                              </div>
                          </li>
                          <li className="flex gap-4 group">
                              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-1 transition-transform group-hover:scale-110">
                                  <CheckCircle2 className="w-5 h-5 text-amber-600" />
                              </div>
                              <div>
                                  <h4 className="font-display font-bold text-zinc-900 text-lg">Instrutores Qualificados</h4>
                                  <p className="text-zinc-600 mt-1 font-light leading-relaxed">Profissionais experientes, pacientes e credenciados pelo DETRAN.</p>
                              </div>
                          </li>
                          <li className="flex gap-4 group">
                              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-1 transition-transform group-hover:scale-110">
                                  <CheckCircle2 className="w-5 h-5 text-amber-600" />
                              </div>
                              <div>
                                  <h4 className="font-display font-bold text-zinc-900 text-lg">Atendimento Humanizado</h4>
                                  <p className="text-zinc-600 mt-1 font-light leading-relaxed">Acompanhamos você em cada etapa burocrática, facilitando sua vida.</p>
                              </div>
                          </li>
                      </ul>
                  </div>
                  
                  <div className="relative">
                       <div className="grid grid-cols-2 gap-4">
                           <div className="space-y-4 pt-12 md:pt-20">
                               <img 
                                  src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop" 
                                  alt="Carro da autoescola" 
                                  className="rounded-[2rem] w-full h-64 object-cover object-center shadow-lg hover:shadow-xl transition-shadow"
                               />
                               <img 
                                  src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=2070&auto=format&fit=crop" 
                                  alt="Aulas práticas" 
                                  className="rounded-[2rem] w-full h-48 object-cover shadow-lg hover:shadow-xl transition-shadow"
                               />
                           </div>
                           <div className="space-y-4">
                               <img 
                                  src="https://images.unsplash.com/photo-1510154687058-294b6338b0f2?q=80&w=2070&auto=format&fit=crop" 
                                  alt="Sala de aula moderna" 
                                  className="rounded-[2rem] w-full h-48 object-cover shadow-lg hover:shadow-xl transition-shadow"
                               />
                               <img 
                                  src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop" 
                                  alt="Habilitação aprovada" 
                                  className="rounded-[2rem] w-full h-64 object-cover shadow-lg hover:shadow-xl transition-shadow"
                               />
                           </div>
                       </div>
                       {/* Decorative blur */}
                       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-amber-400/10 blur-[100px] -z-10 rounded-full"></div>
                  </div>
              </div>
          </div>
      </section>

      {/* Testimonials */}
      <section id="avaliacoes" className="py-24 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-5xl font-display font-bold text-zinc-900 mb-4 tracking-tight">O que dizem nossos alunos</h2>
                  <p className="text-lg text-zinc-600 max-w-2xl mx-auto font-light">Histórias reais de quem já conquistou sua independência no trânsito com a Carlos Gomes.</p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                  {[
                    {
                      text: "Melhor autoescola de Hortolândia! Os instrutores são super atenciosos e me ajudaram a superar o medo de dirigir. Recomendo de olhos fechados.",
                      name: "Mariana Silva",
                      role: "Aprovada de primeira",
                      img: "20"
                    },
                    {
                      text: "Processo rápido e transparente. As motos são excelentes e a pista de treinamento é ótima. Conseguiram encaixar as aulas na minha rotina corrida.",
                      name: "Carlos Eduardo",
                      role: "Adição de categoria A",
                      img: "21"
                    },
                    {
                      text: "Atendimento impecável desde a recepção até as aulas práticas. Tive muita paciência do meu instrutor, que me ensinou todos os macetes para a prova do Detran.",
                      name: "Fernanda Costa",
                      role: "Aprovada de primeira",
                      img: "22"
                    }
                  ].map((review, i) => (
                    <div key={i} className="bg-zinc-50 rounded-[2rem] p-8 border border-zinc-200/60 shadow-sm hover:shadow-md transition-shadow flex flex-col">
                        <div className="flex text-amber-500 mb-6 gap-0.5">
                            {[...Array(5)].map((_, idx) => <Star key={idx} className="w-5 h-5 fill-current" />)}
                        </div>
                        <p className="text-zinc-700 text-lg mb-8 leading-relaxed font-light flex-grow">"{review.text}"</p>
                        <div className="flex items-center gap-4 mt-auto">
                            <div className="w-12 h-12 rounded-full bg-zinc-200 overflow-hidden shrink-0 border-2 border-white shadow-sm">
                              <img src={`https://i.pravatar.cc/150?img=${review.img}`} alt={review.name} className="w-full h-full object-cover"/>
                            </div>
                            <div>
                                <h4 className="font-display font-bold text-zinc-900">{review.name}</h4>
                                <p className="text-sm text-zinc-500">{review.role}</p>
                            </div>
                        </div>
                    </div>
                  ))}
              </div>
          </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden m-4 sm:m-8 rounded-[3rem] bg-zinc-900 shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-amber-500/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3"></div>
          
          <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 tracking-tight leading-[1.1]">
                  Pronto para dar o <br/> próximo passo?
              </h2>
              <p className="text-xl text-zinc-400 mb-10 max-w-xl mx-auto font-light leading-relaxed">
                  Faça sua pré-matrícula hoje e garanta condições especiais e horários flexíveis para suas aulas na Auto Escola Carlos Gomes.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a href="https://wa.me/5519999999999" target="_blank" rel="noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-10 py-5 bg-amber-400 text-zinc-900 text-lg font-bold rounded-full hover:bg-amber-300 transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(251,191,36,0.3)] hover:shadow-[0_0_60px_rgba(251,191,36,0.5)]">
                      Falar com Consultor
                      <ChevronRight className="w-6 h-6" />
                  </a>
              </div>
          </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-zinc-200 mt-12 pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
                  <div className="md:col-span-2">
                      <div className="flex items-center gap-3 mb-6">
                          <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center shadow-md">
                              <Car className="text-amber-400 w-6 h-6" />
                          </div>
                          <span className="font-display font-bold text-xl tracking-tight text-zinc-900">
                              Auto Escola <span className="text-amber-500">Carlos Gomes</span>
                          </span>
                      </div>
                      <p className="text-zinc-500 max-w-sm mb-8 leading-relaxed font-light">
                          Formando condutores com excelência e segurança em Hortolândia. <br/>A sua independência começa aqui com a Carlos Gomes.
                      </p>
                      <div className="flex gap-4">
                          <a 
                            href="https://www.instagram.com/aecarlosgomes/" 
                            target="_blank" 
                            rel="noreferrer" 
                            className="w-12 h-12 rounded-full bg-zinc-50 border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-amber-50 hover:text-amber-600 hover:border-amber-200 transition-all shadow-sm hover:shadow"
                          >
                              <Instagram className="w-5 h-5" />
                          </a>
                      </div>
                  </div>
                  
                  <div>
                      <h4 className="font-display font-bold text-zinc-900 mb-6 text-lg">Contato</h4>
                      <ul className="space-y-4 text-sm text-zinc-600 font-light">
                          <li className="flex items-start gap-3">
                              <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <span className="leading-relaxed">R. Luiz Camilo de Camargo, 140<br/>Remanso Campineiro<br/>Hortolândia - SP, 13184-090</span>
                          </li>
                          <li className="flex items-center gap-3">
                              <Phone className="w-5 h-5 text-amber-500 shrink-0" />
                              <span>(19) 99999-9999</span>
                          </li>
                          <li className="flex items-center gap-3">
                              <Clock className="w-5 h-5 text-amber-500 shrink-0" />
                              <span className="leading-relaxed">Seg a Sex: 08h às 19h<br/>Sáb: 08h às 12h</span>
                          </li>
                      </ul>
                  </div>

                  <div>
                      <h4 className="font-display font-bold text-zinc-900 mb-6 text-lg">Links Rápidos</h4>
                      <ul className="space-y-3 text-sm font-medium text-zinc-500">
                          <li><a href="#servicos" className="hover:text-amber-600 transition-colors">Nossos Serviços</a></li>
                          <li><a href="#diferenciais" className="hover:text-amber-600 transition-colors">Estrutura</a></li>
                          <li><a href="#avaliacoes" className="hover:text-amber-600 transition-colors">Avaliações</a></li>
                          <li><a href="https://www.instagram.com/aecarlosgomes/" target="_blank" rel="noreferrer" className="hover:text-amber-600 transition-colors">Instagram</a></li>
                      </ul>
                  </div>
              </div>
              
              <div className="mt-16 pt-8 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-4">
                  <p className="text-sm text-zinc-400 font-light">
                      &copy; {new Date().getFullYear()} Auto Escola Carlos Gomes. Todos os direitos reservados.
                  </p>
                  <div className="flex gap-6 text-sm text-zinc-400 font-medium">
                      <a href="#" className="hover:text-zinc-900 transition-colors">Termos</a>
                      <a href="#" className="hover:text-zinc-900 transition-colors">Privacidade</a>
                  </div>
              </div>
          </div>
      </footer>
    </div>
  );
}
