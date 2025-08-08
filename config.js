// Configurações do Sistema EAD
const EAD_CONFIG = {
    // Configurações da Empresa
    company: {
        name: 'Minha Empresa',
        logo: 'https://via.placeholder.com/200x80?text=Logo+Empresa',
        primaryColor: '#667eea',
        secondaryColor: '#764ba2',
        timezone: 'America/Sao_Paulo'
    },

    // Configurações do Sistema
    system: {
        title: 'Sistema EAD Corporativo',
        version: '1.0.0',
        language: 'pt-BR',
        dateFormat: 'DD/MM/YYYY',
        timeFormat: 'HH:mm'
    },

    // Configurações de Notificações
    notifications: {
        email: true,
        push: true,
        courseReminders: false,
        weeklyReports: true,
        sound: true
    },

    // Departamentos Disponíveis
    departments: [
        { id: 'vendas', name: 'Vendas', color: '#28a745' },
        { id: 'marketing', name: 'Marketing', color: '#17a2b8' },
        { id: 'ti', name: 'TI', color: '#ffc107' },
        { id: 'rh', name: 'RH', color: '#dc3545' },
        { id: 'financeiro', name: 'Financeiro', color: '#6f42c1' },
        { id: 'operacoes', name: 'Operações', color: '#fd7e14' }
    ],

    // Categorias de Cursos
    courseCategories: [
        { id: 'lideranca', name: 'Liderança', icon: 'fas fa-users' },
        { id: 'vendas', name: 'Vendas', icon: 'fas fa-handshake' },
        { id: 'marketing', name: 'Marketing', icon: 'fas fa-bullhorn' },
        { id: 'ti', name: 'Tecnologia', icon: 'fas fa-code' },
        { id: 'rh', name: 'Recursos Humanos', icon: 'fas fa-user-tie' },
        { id: 'compliance', name: 'Compliance', icon: 'fas fa-shield-alt' },
        { id: 'soft-skills', name: 'Soft Skills', icon: 'fas fa-brain' }
    ],

    // Status de Cursos
    courseStatus: [
        { id: 'draft', name: 'Rascunho', color: '#6c757d' },
        { id: 'active', name: 'Ativo', color: '#28a745' },
        { id: 'completed', name: 'Concluído', color: '#17a2b8' },
        { id: 'archived', name: 'Arquivado', color: '#dc3545' }
    ],

    // Status de Usuários
    userStatus: [
        { id: 'active', name: 'Ativo', color: '#28a745' },
        { id: 'inactive', name: 'Inativo', color: '#dc3545' },
        { id: 'pending', name: 'Pendente', color: '#ffc107' },
        { id: 'suspended', name: 'Suspenso', color: '#6c757d' }
    ],

    // Configurações de Gamificação
    gamification: {
        enabled: true,
        pointsPerCourse: 100,
        pointsPerQuiz: 10,
        pointsPerCertificate: 50,
        badges: [
            { id: 'first-course', name: 'Primeiro Curso', icon: 'fas fa-star', description: 'Completou o primeiro curso' },
            { id: 'excellence', name: 'Excelência', icon: 'fas fa-trophy', description: 'Manteve alta performance' },
            { id: 'consistency', name: 'Consistência', icon: 'fas fa-calendar-check', description: 'Acesso regular por 30 dias' },
            { id: 'mentor', name: 'Mentor', icon: 'fas fa-users', description: 'Ajudou outros colegas' }
        ]
    },

    // Configurações de Relatórios
    reports: {
        defaultPeriod: 30, // dias
        exportFormats: ['pdf', 'excel', 'csv'],
        charts: {
            colors: ['#667eea', '#764ba2', '#28a745', '#17a2b8', '#ffc107', '#dc3545'],
            animation: true,
            responsive: true
        }
    },

    // Integrações Disponíveis
    integrations: [
        { id: 'slack', name: 'Slack', icon: 'fab fa-slack', enabled: false },
        { id: 'teams', name: 'Microsoft Teams', icon: 'fab fa-microsoft', enabled: false },
        { id: 'erp', name: 'ERP', icon: 'fas fa-database', enabled: false },
        { id: 'crm', name: 'CRM', icon: 'fas fa-chart-line', enabled: false },
        { id: 'google-workspace', name: 'Google Workspace', icon: 'fab fa-google', enabled: false }
    ],

    // Configurações de Segurança
    security: {
        passwordMinLength: 8,
        requireSpecialChars: true,
        sessionTimeout: 30, // minutos
        maxLoginAttempts: 5,
        twoFactorAuth: false
    },

    // Configurações de Performance
    performance: {
        cacheEnabled: true,
        cacheDuration: 3600, // segundos
        lazyLoading: true,
        imageOptimization: true
    },

    // Configurações de Acessibilidade
    accessibility: {
        highContrast: false,
        fontSize: 'medium',
        screenReader: false,
        keyboardNavigation: true
    },

    // Mensagens do Sistema
    messages: {
        welcome: 'Bem-vindo ao Sistema EAD Corporativo!',
        courseCreated: 'Curso criado com sucesso!',
        courseUpdated: 'Curso atualizado com sucesso!',
        courseDeleted: 'Curso excluído com sucesso!',
        userCreated: 'Usuário criado com sucesso!',
        userUpdated: 'Usuário atualizado com sucesso!',
        userDeleted: 'Usuário excluído com sucesso!',
        reportGenerated: 'Relatório gerado com sucesso!',
        error: 'Ocorreu um erro. Tente novamente.',
        confirmDelete: 'Tem certeza que deseja excluir este item?',
        loading: 'Carregando...',
        noData: 'Nenhum dado encontrado.',
        saveSuccess: 'Dados salvos com sucesso!'
    },

    // Configurações de Paginação
    pagination: {
        itemsPerPage: 10,
        maxPages: 5,
        showFirstLast: true
    },

    // Configurações de Upload
    upload: {
        maxFileSize: 10, // MB
        allowedTypes: ['jpg', 'jpeg', 'png', 'gif', 'pdf', 'doc', 'docx', 'ppt', 'pptx'],
        imageMaxWidth: 1920,
        imageMaxHeight: 1080
    },

    // Configurações de Certificados
    certificates: {
        template: 'default',
        includeLogo: true,
        includeSignature: true,
        validDays: 365,
        autoGenerate: true
    },

    // Configurações de Avaliações
    assessments: {
        passingScore: 70,
        maxAttempts: 3,
        timeLimit: 30, // minutos
        randomizeQuestions: true,
        showResults: true
    },

    // Configurações de Fóruns
    forums: {
        enabled: true,
        moderation: true,
        maxPostsPerDay: 10,
        allowAttachments: true
    },

    // Configurações de Backup
    backup: {
        autoBackup: true,
        backupFrequency: 'daily',
        retentionDays: 30,
        includeFiles: true
    }
};

// Função para obter configuração
function getConfig(key) {
    const keys = key.split('.');
    let value = EAD_CONFIG;
    
    for (const k of keys) {
        if (value && typeof value === 'object' && k in value) {
            value = value[k];
        } else {
            return null;
        }
    }
    
    return value;
}

// Função para definir configuração
function setConfig(key, value) {
    const keys = key.split('.');
    let config = EAD_CONFIG;
    
    for (let i = 0; i < keys.length - 1; i++) {
        if (!(keys[i] in config)) {
            config[keys[i]] = {};
        }
        config = config[keys[i]];
    }
    
    config[keys[keys.length - 1]] = value;
}

// Função para obter departamento por ID
function getDepartment(id) {
    return EAD_CONFIG.departments.find(dept => dept.id === id);
}

// Função para obter categoria de curso por ID
function getCourseCategory(id) {
    return EAD_CONFIG.courseCategories.find(cat => cat.id === id);
}

// Função para obter status de curso por ID
function getCourseStatus(id) {
    return EAD_CONFIG.courseStatus.find(status => status.id === id);
}

// Função para obter status de usuário por ID
function getUserStatus(id) {
    return EAD_CONFIG.userStatus.find(status => status.id === id);
}

// Função para obter mensagem do sistema
function getMessage(key) {
    return EAD_CONFIG.messages[key] || key;
}

// Exportar configurações para uso global
if (typeof window !== 'undefined') {
    window.EAD_CONFIG = EAD_CONFIG;
    window.getConfig = getConfig;
    window.setConfig = setConfig;
    window.getDepartment = getDepartment;
    window.getCourseCategory = getCourseCategory;
    window.getCourseStatus = getCourseStatus;
    window.getUserStatus = getUserStatus;
    window.getMessage = getMessage;
} 