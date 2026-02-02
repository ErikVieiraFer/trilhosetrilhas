import { useState } from 'react'
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react'

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'Preciso ter experiência em trilhas para participar?',
      answer: 'Não necessariamente! Oferecemos viagens para todos os níveis de experiência. Cada viagem tem uma classificação de dificuldade (Fácil, Moderada ou Difícil) para você escolher a que melhor se adequa ao seu preparo físico. Nossos guias estão sempre prontos para auxiliar iniciantes.'
    },
    {
      question: 'O que está incluso no valor da viagem?',
      answer: 'Cada viagem tem seus itens inclusos listados na descrição, mas geralmente incluem: transporte ida e volta, guia especializado, taxas de entrada em parques e, em alguns casos, equipamentos de camping. Alimentação e equipamentos pessoais normalmente não estão inclusos, a menos que especificado.'
    },
    {
      question: 'Como funciona o sistema de reservas?',
      answer: 'É muito simples! Entre em contato conosco pelo WhatsApp, escolha a viagem desejada e nosso time irá te orientar sobre disponibilidade, formas de pagamento e toda a documentação necessária. Trabalhamos com reserva mediante sinal para garantir sua vaga.'
    },
    {
      question: 'Posso cancelar minha reserva? Qual a política de reembolso?',
      answer: 'Sim, entendemos que imprevistos acontecem. Cancelamentos com mais de 15 dias de antecedência têm reembolso de 80% do valor pago. Entre 7 e 15 dias, 50%. Com menos de 7 dias, não há reembolso, mas você pode transferir sua vaga para outra pessoa ou reagendar para outra data (sujeito a disponibilidade).'
    },
    {
      question: 'Quais equipamentos preciso levar?',
      answer: 'Cada viagem tem uma lista específica de "O que levar" na descrição. Geralmente incluem: mochila, garrafa de água, protetor solar, repelente, lanterna, roupas adequadas e calçados confortáveis. Para viagens com camping, também são necessários saco de dormir e isolante térmico.'
    },
    {
      question: 'As viagens têm seguro?',
      answer: 'Sim! Todas as nossas viagens incluem seguro de acidentes pessoais. Além disso, nossos guias são certificados e treinados em primeiros socorros. A segurança dos nossos aventureiros é nossa prioridade número um.'
    },
    {
      question: 'Qual é o tamanho dos grupos?',
      answer: 'Trabalhamos com grupos pequenos e intimistas, geralmente entre 10 e 25 pessoas, dependendo da viagem. Isso garante uma experiência personalizada, maior segurança e um menor impacto ambiental nos locais visitados.'
    },
    {
      question: 'Posso levar crianças nas viagens?',
      answer: 'Depende da viagem! Algumas trilhas de dificuldade "Fácil" ou "Moderada" são adequadas para crianças acima de 8 anos, sempre acompanhadas pelos responsáveis. Entre em contato conosco para verificar qual viagem é mais adequada para sua família.'
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="section-spacing bg-blue-950">
      <div className="container-centered">

        {/* Header - TUDO BEM CENTRALIZADO */}
        <div style={{ width: '100%', maxWidth: '80rem', margin: '0 auto', textAlign: 'center', marginBottom: '5rem' }}>
          <div className="flex justify-center mb-8">
            <div className="icon-circle icon-circle-xl icon-circle-cyan">
              <HelpCircle className="text-cyan-400" size={32} />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8">
            Perguntas <span className="gradient-text">Frequentes</span>
          </h2>
          <p className="text-white/70 text-lg md:text-xl leading-relaxed" style={{ maxWidth: '48rem', margin: '0 auto', textAlign: 'center', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>
            Tire suas dúvidas sobre nossas viagens e serviços
          </p>
        </div>

        {/* FAQ Accordion - MAIS ESPAÇO ENTRE CARDS */}
        <div style={{ maxWidth: '56rem', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${openIndex === index ? 'active' : ''}`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="faq-trigger"
              >
                <span className="text-white font-semibold text-lg pr-8">
                  {faq.question}
                </span>
                <div className={`icon-circle icon-circle-sm ${openIndex === index ? 'icon-circle-cyan' : 'bg-white/10'} transition-all duration-300`}>
                  <ChevronDown
                    size={18}
                    className={`text-cyan-400 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="faq-content text-white/70 leading-relaxed text-base">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Footer - MAIS ESPAÇO ACIMA */}
        <div className="text-center" style={{ marginTop: '5rem' }}>
          <p className="text-white/60 mb-8 text-lg">
            Ainda tem dúvidas?
          </p>
          <a
            href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER || '5527999999999'}?text=Olá! Tenho algumas dúvidas sobre as viagens.`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow-cyan inline-flex items-center gap-4 rounded-full btn-gradient text-white font-bold text-xl py-6 px-10 hover:scale-105 transition-transform duration-300"
          >
            <div className="icon-circle icon-circle-md bg-green-500">
              <MessageCircle size={20} className="text-white" />
            </div>
            Fale Conosco pelo WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

export default FAQSection
