// meu-chat.js (Este arquivo será hospedado no GitHub)

document.addEventListener('DOMContentLoaded', () => {
    const chatbotContainer = document.createElement('div');
    chatbotContainer.id = 'frame-chatbot-container';
    document.body.appendChild(chatbotContainer);

    const chatbox = document.createElement('div');
    chatbox.id = 'frame-chatbox';
    chatbotContainer.appendChild(chatbox);

    const chatMessages = document.createElement('div');
    chatMessages.id = 'frame-chat-messages';
    chatbox.appendChild(chatMessages);

    const chatInput = document.createElement('div');
    chatInput.id = 'frame-chat-input';
    chatbox.appendChild(chatInput);

    let currentLanguage = 'pt'; // Default language
    let currentUserType = null; // 'contratante' or 'criadora'

    const messages = {
        pt: {
            welcome: "Bem-vindo(a) à Frame Agency, o maior ecossistema de experiências personalizadas da América Latina.",
            selectLanguage: "Para começar, por favor, selecione o seu idioma:",
            selectUserType: "Selecione a opção mais adequada para o seu caso:",
            contratanteOptions: "Selecione uma opção para contratantes:",
            criadoraOptions: "Selecione uma opção para criadoras:",
            faq: {
                contratante: {
                    contratarModelo: {
                        question: "Quero contratar uma modelo",
                        answer: "Para contratar uma modelo, você pode navegar pelo nosso catálogo de criadoras. Após encontrar a criadora ideal, você poderá agendar experiências personalizadas, como chamadas de vídeo, presenças VIP ou jantares. A plataforma oferece ferramentas para promoção de anúncios, atendimento profissional, confirmação de agenda, chat ao vivo e instrumentos contratuais para formalizar seus acordos. Lembre-se que a Frame atua como intermediadora e não tem ingerência sobre as decisões autônomas da criadora, como valores e disponibilidade. Para iniciar, clique no botão abaixo.",
                        buttonText: "Ver Criadoras",
                        buttonLink: "https://frameag.com/catalogo" // Exemplo de link para o catálogo
                    },
                    pagamentos: {
                        question: "Como funcionam os pagamentos?",
                        answer: "Os pagamentos na Frame Agency são realizados através de Gateways de Pagamento integrados à plataforma, como Pagar.me, PushinPay e Stripe. Aceitamos transações via cartão de crédito e PIX. A emissão de notas fiscais de serviço (NFS-e) é feita para todas as transações, e você pode solicitá-las por e-mail (contato@frameag.com) em até 3 dias úteis.",
                        buttonText: "Entender mais sobre pagamentos",
                        buttonLink: "https://frameag.com/termos#pagamentos" // Link para a seção de pagamentos
                    },
                    reembolso: {
                        question: "Política de Reembolso",
                        answer: "O reembolso integral é assegurado em casos de inadimplemento total dos serviços contratados, como a ausência injustificada da criadora. Para serviços por assinatura (Frame Premium, Frame Black, bots do Telegram), o reembolso pode ser analisado em caso de falha substancial da plataforma que impossibilite o uso. O direito de arrependimento de 7 dias não se aplica a serviços digitais de fruição imediata. Para experiências agendadas, 50% do valor pago antecipadamente não é reembolsável em caso de violação dos termos, pois cobre custos operacionais. Solicitações de reembolso por falhas da plataforma devem ser reportadas em até 48 horas com evidências. Para mais detalhes, consulte nossa política completa.",
                        buttonText: "Ver Política de Reembolso",
                        buttonLink: "https://frameag.com/termos#reembolso" // Link para a seção de reembolso
                    },
                    segurancaVerificacao: {
                        question: "Segurança e Verificação de Perfis",
                        answer: "A Frame Agency prioriza a segurança. Todas as criadoras passam por um processo de verificação de identidade rigoroso, incluindo envio de documentos e autenticação facial recorrente via MetaMap Inc. O processo de autenticação facial também pode ser exigido de contratantes em casos de denúncia de comportamento suspeito ou fraude. A plataforma utiliza IA para monitoramento proativo de conteúdo e possui uma Equipe de Segurança dedicada para investigar denúncias e reportar ilícitos às autoridades.",
                        buttonText: "Saiba mais sobre Segurança",
                        buttonLink: "https://frameag.com/centro-de-seguranca" // Exemplo de link para o centro de segurança
                    },
                    suporte: {
                        question: "Canais de Suporte",
                        answer: "Nossa equipe de atendimento está disponível para ajudar! Você pode nos contatar pelos seguintes canais oficiais: E-mail de suporte (contato@frameag.com), E-mail jurídico (juridico@frameag.com) e nosso canal no Telegram (t.me/suporteframebot), disponível 24 horas. Não utilizamos WhatsApp para comunicação oficial.",
                        buttonText: "Falar com Suporte 24h",
                        buttonLink: "https://t.me/suporteframebot"
                    },
                    outrasDuvidas: {
                        question: "Outras dúvidas",
                        answer: "Se sua dúvida não foi respondida, por favor, descreva-a em detalhes ou clique em 'Falar com Suporte' para ser atendido por um de nossos especialistas.",
                        buttonText: "Falar com Suporte 24h",
                        buttonLink: "https://t.me/suporteframebot"
                    }
                },
                criadora: {
                    tornarAgenciada: {
                        question: "Como me tornar uma Criadora Agenciada?",
                        answer: "Criadoras agenciadas têm suporte estratégico e operacional completo, incluindo ferramentas de marketing, identidade visual, consultoria de performance, apoio na produção de conteúdo e gerenciamento de redes sociais. Para saber mais sobre como se tornar uma agenciada e os benefícios exclusivos, entre em contato com nossa equipe.",
                        buttonText: "Falar com a Equipe de Agenciamento",
                        buttonLink: "mailto:contato@frameag.com"
                    },
                    divulgacaoAnunciante: {
                        question: "Como funciona a divulgação como Anunciante?",
                        answer: "Como anunciante, você utiliza a plataforma de forma independente para promover seus serviços através de planos de divulgação. Você terá acesso a anúncios com foco em geolocalização, destaque no ranking e funcionalidades extras como exibição de número de contato ou chatbot automatizado. Você tem autonomia na gestão de suas publicações.",
                        buttonText: "Ver Planos de Divulgação",
                        buttonLink: "https://frameag.com/termos#anunciante" // Exemplo de link para a seção de anunciante
                    },
                    requisitosCadastro: {
                        question: "Requisitos para Cadastro e Verificação",
                        answer: "Para se cadastrar como criadora, você deve ter 18 anos ou mais e enviar documento de identidade válido (frente e verso) e uma foto segurando o documento. É obrigatória a autenticação facial ao vivo no cadastro e mensalmente para manter o perfil ativo, garantindo a autenticidade e prevenindo fraudes. Seus dados biométricos são armazenados de forma segura e em conformidade com a LGPD.",
                        buttonText: "Iniciar Cadastro",
                        buttonLink: "https://frameag.com/termos#cadastro" // Link para a seção de cadastro
                    },
                    regrasPublicacao: {
                        question: "Regras de Publicação de Conteúdo",
                        answer: "Você é integralmente responsável pelo conteúdo que publica. É proibido qualquer conteúdo que remeta à infantilização ou exploração, ou que seja ilegal, difamatório, odioso, discriminatório, ameaçador, ou que viole direitos de terceiros. A plataforma monitora proativamente o conteúdo e pode remover imediatamente materiais inadequados. O uso de pseudônimos é permitido, desde que não haja intuito de fraude.",
                        buttonText: "Ver Regras Completas de Conteúdo",
                        buttonLink: "https://frameag.com/termos#publicacoes" // Link para a seção de publicações
                    },
                    penalidadesApelacao: {
                        question: "Penalidades e Apelação",
                        answer: "O descumprimento dos Termos pode resultar em advertência, redução de visibilidade, bloqueio temporário, suspensão prolongada ou exclusão definitiva. Se você for penalizado e discordar, pode contestar a decisão em até 5 dias úteis via juridico@frameag.com ou frameag.com/contestar, apresentando evidências. Analisaremos sua contestação em até 5 dias úteis.",
                        buttonText: "Contestar Penalidade",
                        buttonLink: "https://frameag.com/contestar"
                    },
                    suporte: {
                        question: "Canais de Suporte",
                        answer: "Nossa equipe de atendimento está disponível para ajudar! Você pode nos contatar pelos seguintes canais oficiais: E-mail de suporte (contato@frameag.com), E-mail jurídico (juridico@frameag.com) e nosso canal no Telegram (t.me/suporteframebot), disponível 24 horas. Não utilizamos WhatsApp para comunicação oficial.",
                        buttonText: "Falar com Suporte 24h",
                        buttonLink: "https://t.me/suporteframebot"
                    },
                    outrasDuvidas: {
                        question: "Outras dúvidas",
                        answer: "Se sua dúvida não foi respondida, por favor, descreva-a em detalhes ou clique em 'Falar com Suporte' para ser atendido por um de nossos especialistas.",
                        buttonText: "Falar com Suporte 24h",
                        buttonLink: "https://t.me/suporteframebot"
                    }
                }
            }
        },
        es: {
            welcome: "Bienvenido(a) a Frame Agency, el mayor ecosistema de experiencias personalizadas de América Latina.",
            selectLanguage: "Para empezar, por favor, seleccione su idioma:",
            selectUserType: "Seleccione la opción más adecuada para su caso:",
            contratanteOptions: "Seleccione una opción para contratantes:",
            criadoraOptions: "Seleccione una opción para creadoras:",
            faq: {
                contratante: {
                    contratarModelo: {
                        question: "Quiero contratar una modelo",
                        answer: "Para contratar una modelo, puede navegar por nuestro catálogo de creadoras. Después de encontrar la creadora ideal, podrá programar experiencias personalizadas, como videollamadas, presencias VIP o cenas. La plataforma ofrece herramientas para la promoción de anuncios, atención profesional, confirmación de agenda, chat en vivo e instrumentos contractuales para formalizar sus acuerdos. Recuerde que Frame actúa como intermediario y no tiene injerencia sobre las decisiones autónomas de la creadora, como valores y disponibilidad. Para empezar, haga clic en el botón de abajo.",
                        buttonText: "Ver Creadoras",
                        buttonLink: "https://frameag.com/catalogo"
                    },
                    pagamentos: {
                        question: "¿Cómo funcionan los pagos?",
                        answer: "Los pagos en Frame Agency se realizan a través de Pasarelas de Pago integradas en la plataforma, como Pagar.me, PushinPay y Stripe. Aceptamos transacciones vía tarjeta de crédito y PIX. La emisión de facturas de servicio (NFS-e) se realiza para todas las transacciones, y puede solicitarlas por correo electrónico (contato@frameag.com) en un plazo de 3 días hábiles.",
                        buttonText: "Entender más sobre pagos",
                        buttonLink: "https://frameag.com/termos#pagamentos"
                    },
                    reembolso: {
                        question: "Política de Reembolso",
                        answer: "El reembolso integral se garantiza en casos de incumplimiento total de los servicios contratados, como la ausencia injustificada de la creadora. Para servicios de suscripción (Frame Premium, Frame Black, bots de Telegram), el reembolso puede ser analizado en caso de una falla sustancial de la plataforma que impida el uso. El derecho de desistimiento de 7 días no se aplica a servicios digitales de disfrute inmediato. Para experiencias programadas, el 50% del valor pagado por adelantado no es reembolsable en caso de violación de los términos, ya que cubre los costos operativos. Las solicitudes de reembolso por fallas de la plataforma deben ser reportadas dentro de las 48 horas con evidencia. Para más detalles, consulte nuestra política completa.",
                        buttonText: "Ver Política de Reembolso",
                        buttonLink: "https://frameag.com/termos#reembolso"
                    },
                    segurancaVerificacao: {
                        question: "Seguridad y Verificación de Perfiles",
                        answer: "Frame Agency prioriza la seguridad. Todas las creadoras pasan por un riguroso proceso de verificación de identidad, que incluye el envío de documentos y la autenticación facial recurrente a través de MetaMap Inc. El proceso de autenticación facial también puede ser requerido a los contratantes en casos de denuncia de comportamiento sospechoso o fraude. La plataforma utiliza IA para el monitoreo proactivo de contenido y cuenta con un Equipo de Seguridad dedicado para investigar denuncias y reportar ilícitos a las autoridades.",
                        buttonText: "Saber más sobre Seguridad",
                        buttonLink: "https://frameag.com/centro-de-seguranca"
                    },
                    suporte: {
                        question: "Canales de Soporte",
                        answer: "¡Nuestro equipo de atención está disponible para ayudar! Puede contactarnos a través de los siguientes canales oficiales: Correo electrónico de soporte (contato@frameag.com), Correo electrónico legal (juridico@frameag.com) y nuestro canal de Telegram (t.me/suporteframebot), disponible las 24 horas. No utilizamos WhatsApp para comunicación oficial.",
                        buttonText: "Hablar con Soporte 24h",
                        buttonLink: "https://t.me/suporteframebot"
                    },
                    outrasDuvidas: {
                        question: "Otras dudas",
                        answer: "Si su duda no ha sido respondida, por favor, descríbala en detalle o haga clic en 'Hablar con Soporte' para ser atendido por uno de nuestros especialistas.",
                        buttonText: "Hablar con Soporte 24h",
                        buttonLink: "https://t.me/suporteframebot"
                    }
                },
                criadora: {
                    tornarAgenciada: {
                        question: "¿Cómo convertirme en una Creadora Agenciada?",
                        answer: "Las creadoras agenciadas cuentan con soporte estratégico y operativo completo, incluyendo herramientas de marketing, identidad visual, consultoría de rendimiento, apoyo en la producción de contenido y gestión de redes sociales. Para saber más sobre cómo convertirse en una agenciada y los beneficios exclusivos, póngase en contacto con nuestro equipo.",
                        buttonText: "Hablar con el Equipo de Agenciamiento",
                        buttonLink: "mailto:contato@frameag.com"
                    },
                    divulgacaoAnunciante: {
                        question: "¿Cómo funciona la divulgación como Anunciante?",
                        answer: "Como anunciante, usted utiliza la plataforma de forma independiente para promocionar sus servicios a través de planes de divulgación. Tendrá acceso a anuncios con enfoque en geolocalización, destaque en el ranking y funcionalidades extras como la visualización de número de contacto o chatbot automatizado. Usted tiene autonomía en la gestión de sus publicaciones.",
                        buttonText: "Ver Planes de Divulgación",
                        buttonLink: "https://frameag.com/termos#anunciante"
                    },
                    requisitosCadastro: {
                        question: "Requisitos para Registro y Verificación",
                        answer: "Para registrarse como creadora, debe tener 18 años o más y enviar un documento de identidad válido (anverso y reverso) y una foto sosteniendo el documento. La autenticación facial en vivo es obligatoria al registrarse y mensualmente para mantener el perfil activo, garantizando la autenticidad y previniendo fraudes. Sus datos biométricos se almacenan de forma segura y de acuerdo con la LGPD.",
                        buttonText: "Iniciar Registro",
                        buttonLink: "https://frameag.com/termos#cadastro"
                    },
                    regrasPublicacao: {
                        question: "Reglas de Publicación de Contenido",
                        answer: "Usted es totalmente responsable del contenido que publica. Está prohibido cualquier contenido que se refiera a la infantilización o explotación, o que sea ilegal, difamatorio, odioso, discriminatorio, amenazante, o que viole derechos de terceros. La plataforma monitorea proactivamente el contenido y puede eliminar inmediatamente materiales inapropiados. El uso de seudónimos está permitido, siempre que no haya intención de fraude.",
                        buttonText: "Ver Reglas Completas de Contenido",
                        buttonLink: "https://frameag.com/termos#publicacoes"
                    },
                    penalidadesApelacao: {
                        question: "Penalidades y Apelación",
                        answer: "El incumplimiento de los Términos puede resultar en advertencia, reducción de visibilidad, bloqueo temporal, suspensión prolongada o exclusión definitiva. Si es penalizado y no está de acuerdo, puede impugnar la decisión dentro de los 5 días hábiles a través de juridico@frameag.com o frameag.com/contestar, presentando pruebas. Analizaremos su impugnación en un plazo de 5 días hábiles.",
                        buttonText: "Impugnar Penalidad",
                        buttonLink: "https://frameag.com/contestar"
                    },
                    suporte: {
                        question: "Canales de Soporte",
                        answer: "¡Nuestro equipo de atención está disponible para ayudar! Puede contactarnos a través de los siguientes canales oficiales: Correo electrónico de soporte (contato@frameag.com), Correo electrónico legal (juridico@frameag.com) y nuestro canal de Telegram (t.me/suporteframebot), disponible las 24 horas. No utilizamos WhatsApp para comunicación oficial.",
                        buttonText: "Hablar con Soporte 24h",
                        buttonLink: "https://t.me/suporteframebot"
                    },
                    outrasDuvidas: {
                        question: "Otras dudas",
                        answer: "Si su duda no ha sido respondida, por favor, descríbala en detalle o haga clic en 'Hablar con Soporte' para ser atendido por uno de nuestros especialistas.",
                        buttonText: "Hablar con Soporte 24h",
                        buttonLink: "https://t.me/suporteframebot"
                    }
                }
            }
        },
        en: {
            welcome: "Welcome to Frame Agency, Latin America's largest ecosystem for personalized experiences.",
            selectLanguage: "To start, please select your language:",
            selectUserType: "Select the option most suitable for your case:",
            contratanteOptions: "Select an option for contractors:",
            criadoraOptions: "Select an option for creators:",
            faq: {
                contratante: {
                    contratarModelo: {
                        question: "I want to hire a model",
                        answer: "To hire a model, you can browse our creators' catalog. After finding the ideal creator, you can schedule personalized experiences, such as video calls, VIP appearances, or dinners. The platform offers tools for ad promotion, professional assistance, schedule confirmation, live chat, and contractual instruments to formalize your agreements. Please remember that Frame acts as an intermediary and has no control over the creator's autonomous decisions, such as values and availability. To start, click the button below.",
                        buttonText: "View Creators",
                        buttonLink: "https://frameag.com/catalogo"
                    },
                    pagamentos: {
                        question: "How do payments work?",
                        answer: "Payments at Frame Agency are processed through integrated Payment Gateways, such as Pagar.me, PushinPay, and Stripe. We accept transactions via credit card and PIX. Service invoices (NFS-e) are issued for all transactions, and you can request them by email (contato@frameag.com) within 3 business days.",
                        buttonText: "Understand more about payments",
                        buttonLink: "https://frameag.com/termos#pagamentos"
                    },
                    reembolso: {
                        question: "Refund Policy",
                        answer: "Full refunds are guaranteed in cases of total non-performance of contracted services, such as the unjustified absence of the creator. For subscription services (Frame Premium, Frame Black, Telegram bots), refunds may be considered in case of a substantial platform failure that prevents use. The 7-day right of withdrawal does not apply to digital services with immediate enjoyment. For scheduled experiences, 50% of the upfront payment is non-refundable in case of terms violation, as it covers operational costs. Refund requests for platform failures must be reported within 48 hours with evidence. For more details, please consult our full policy.",
                        buttonText: "View Refund Policy",
                        buttonLink: "https://frameag.com/termos#reembolso"
                    },
                    segurancaVerificacao: {
                        question: "Security and Profile Verification",
                        answer: "Frame Agency prioritizes security. All creators undergo a rigorous identity verification process, including document submission and recurring facial authentication via MetaMap Inc. Facial authentication may also be required from contractors in cases of suspicious behavior or fraud reports. The platform uses AI for proactive content monitoring and has a dedicated Security Team to investigate reports and report illicit activities to authorities.",
                        buttonText: "Learn more about Security",
                        buttonLink: "https://frameag.com/centro-de-seguranca"
                    },
                    suporte: {
                        question: "Support Channels",
                        answer: "Our support team is here to help! You can contact us through the following official channels: Support email (contato@frameag.com), Legal email (juridico@frameag.com), and our Telegram channel (t.me/suporteframebot), available 24 hours. We do not use WhatsApp for official communication.",
                        buttonText: "Talk to 24h Support",
                        buttonLink: "https://t.me/suporteframebot"
                    },
                    outrasDuvidas: {
                        question: "Other questions",
                        answer: "If your question has not been answered, please describe it in detail or click 'Talk to Support' to be assisted by one of our specialists.",
                        buttonText: "Talk to 24h Support",
                        buttonLink: "https://t.me/suporteframebot"
                    }
                },
                criadora: {
                    tornarAgenciada: {
                        question: "How to become an Agency Creator?",
                        answer: "Agency creators receive comprehensive strategic and operational support, including marketing tools, visual identity, performance consulting, content production assistance, and social media management. To learn more about becoming an agency creator and exclusive benefits, please contact our team.",
                        buttonText: "Talk to Agency Team",
                        buttonLink: "mailto:contato@frameag.com"
                    },
                    divulgacaoAnunciante: {
                        question: "How does Advertiser promotion work?",
                        answer: "As an advertiser, you use the platform independently to promote your services through promotion plans. You will have access to ads focused on geolocation, ranking highlights, and extra features such as contact number display or automated chatbot. You have autonomy in managing your publications.",
                        buttonText: "View Promotion Plans",
                        buttonLink: "https://frameag.com/termos#anunciante"
                    },
                    requisitosCadastro: {
                        question: "Registration and Verification Requirements",
                        answer: "To register as a creator, you must be 18 years or older and submit a valid ID document (front and back) and a photo holding the document. Live facial authentication is mandatory upon registration and monthly to keep the profile active, ensuring authenticity and preventing fraud. Your biometric data is stored securely and in compliance with LGPD.",
                        buttonText: "Start Registration",
                        buttonLink: "https://frameag.com/termos#cadastro"
                    },
                    regrasPublicacao: {
                        question: "Content Publication Rules",
                        answer: "You are fully responsible for the content you publish. Any content that refers to infantilization or exploitation, or that is illegal, defamatory, hateful, discriminatory, threatening, or that violates third-party rights, is prohibited. The platform proactively monitors content and may immediately remove inappropriate materials. The use of pseudonyms is allowed, provided there is no intent to defraud.",
                        buttonText: "View Full Content Rules",
                        buttonLink: "https://frameag.com/termos#publicacoes"
                    },
                    penalidadesApelacao: {
                        question: "Penalties and Appeal",
                        answer: "Non-compliance with the Terms may result in a warning, reduced visibility, temporary blocking, prolonged suspension, or permanent exclusion. If you are penalized and disagree, you can appeal the decision within 5 business days via juridico@frameag.com or frameag.com/contestar, providing evidence. We will review your appeal within 5 business days.",
                        buttonText: "Appeal Penalty",
                        buttonLink: "https://frameag.com/contestar"
                    },
                    suporte: {
                        question: "Support Channels",
                        answer: "Our support team is here to help! You can contact us through the following official channels: Support email (contato@frameag.com), Legal email (juridico@frameag.com), and our Telegram channel (t.me/suporteframebot), available 24 hours. We do not use WhatsApp for official communication.",
                        buttonText: "Talk to 24h Support",
                        buttonLink: "https://t.me/suporteframebot"
                    },
                    outrasDuvidas: {
                        question: "Other questions",
                        answer: "If your question has not been answered, please describe it in detail or click 'Talk to Support' to be assisted by one of our specialists.",
                        buttonText: "Talk to 24h Support",
                        buttonLink: "https://t.me/suporteframebot"
                    }
                }
            }
        }
    };

    // Function to simulate typing effect
    function typeWriterEffect(text, element, delay = 50) {
        let i = 0;
        element.innerHTML = ''; // Clear previous text
        return new Promise(resolve => {
            function type() {
                if (i < text.length) {
                    element.innerHTML += text.charAt(i);
                    i++;
                    setTimeout(type, delay);
                } else {
                    resolve();
                }
            }
            type();
        });
    }

    // Function to display a message in the chat
    function displayMessage(text, isUser = false) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('chat-message');
        if (isUser) {
            msgDiv.classList.add('user-message');
        } else {
            msgDiv.classList.add('bot-message');
        }
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight; // Scroll to bottom
        return typeWriterEffect(text, msgDiv);
    }

    // Function to display options as buttons
    function displayOptions(options, callback) {
        chatInput.innerHTML = ''; // Clear previous options
        options.forEach(option => {
            const button = document.createElement('button');
            button.textContent = option.text;
            button.classList.add('chat-option-button');
            button.onclick = () => {
                displayMessage(option.text, true); // Show user's choice
                callback(option.value);
            };
            chatInput.appendChild(button);
        });
    }

    // Chatbot flow functions
    async function startChat() {
        await displayMessage(messages[currentLanguage].welcome);
        await displayMessage(messages[currentLanguage].selectLanguage);
        displayOptions([
            { text: "Português", value: "pt" },
            { text: "Español", value: "es" },
            { text: "English", value: "en" }
        ], handleLanguageSelection);
    }

    async function handleLanguageSelection(lang) {
        currentLanguage = lang;
        await displayMessage(messages[currentLanguage].selectUserType);
        displayOptions([
            { text: messages[currentLanguage].faq.contratante.question.replace("Quero contratar uma modelo", "Sou Contratante / Comprador"), value: "contratante" }, // Reusing text for button
            { text: messages[currentLanguage].faq.criadora.tornarAgenciada.question.replace("Como me tornar uma Criadora Agenciada?", "Sou Criadora / Anunciante"), value: "criadora" } // Reusing text for button
        ], handleUserTypeSelection);
    }

    async function handleUserTypeSelection(userType) {
        currentUserType = userType;
        await displayMessage(messages[currentLanguage][userType + 'Options']);
        const faqOptions = Object.values(messages[currentLanguage].faq[userType]).map(item => ({
            text: item.question,
            value: item.question // Use question as value for simplicity
        }));
        displayOptions(faqOptions, handleFaqQuestion);
    }

    async function handleFaqQuestion(question) {
        const faqItem = Object.values(messages[currentLanguage].faq[currentUserType]).find(item => item.question === question);
        if (faqItem) {
            await displayMessage(faqItem.answer);
            if (faqItem.buttonText && faqItem.buttonLink) {
                const button = document.createElement('button');
                button.textContent = faqItem.buttonText;
                button.classList.add('chat-action-button');
                button.onclick = () => window.open(faqItem.buttonLink, '_blank');
                chatInput.innerHTML = ''; // Clear previous options
                chatInput.appendChild(button);
            }
            // Option to go back to main menu or ask another question
            const backButton = document.createElement('button');
            backButton.textContent = messages[currentLanguage].faq.outrasDuvidas.question; // "Outras dúvidas"
            backButton.classList.add('chat-option-button');
            backButton.onclick = () => handleUserTypeSelection(currentUserType); // Go back to user type options
            chatInput.appendChild(backButton);

        } else {
            await displayMessage("Desculpe, não entendi sua pergunta. Por favor, tente novamente ou selecione uma das opções.");
            handleUserTypeSelection(currentUserType); // Go back to user type options
        }
    }

    // Start the chatbot
    startChat();

    // Basic CSS for the chatbot (can be moved to a separate CSS file)
    const style = document.createElement('style');
    style.innerHTML = `
        #frame-chatbot-container {
            position: fixed;
            bottom: 20px;
            right: 20px;
            width: 350px;
            height: 500px;
            background-color: #fff;
            border-radius: 10px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            display: flex;
            flex-direction: column;
            overflow: hidden;
            font-family: 'Arial', sans-serif;
            z-index: 1000;
        }
        #frame-chatbox {
            flex-grow: 1;
            display: flex;
            flex-direction: column;
            padding: 15px;
        }
        #frame-chat-messages {
            flex-grow: 1;
            overflow-y: auto;
            padding-right: 10px;
            margin-bottom: 10px;
        }
        .chat-message {
            padding: 8px 12px;
            border-radius: 8px;
            margin-bottom: 8px;
            max-width: 80%;
            word-wrap: break-word;
        }
        .bot-message {
            background-color: #e0e0e0;
            align-self: flex-start;
            color: #333;
        }
        .user-message {
            background-color: #007bff;
            color: white;
            align-self: flex-end;
        }
        #frame-chat-input {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            padding-top: 10px;
            border-top: 1px solid #eee;
        }
        .chat-option-button, .chat-action-button {
            background-color: #f0f0f0;
            border: 1px solid #ddd;
            border-radius: 5px;
            padding: 10px 15px;
            cursor: pointer;
            font-size: 14px;
            color: #333;
            transition: background-color 0.2s ease;
            flex: 1 1 auto; /* Allow buttons to grow and shrink */
            min-width: 120px; /* Minimum width for buttons */
            text-align: center;
        }
        .chat-option-button:hover, .chat-action-button:hover {
            background-color: #e0e0e0;
        }
        .chat-action-button {
            background-color: #28a745;
            color: white;
            border-color: #28a745;
        }
        .chat-action-button:hover {
            background-color: #218838;
        }
    `;
    document.head.appendChild(style);
});
