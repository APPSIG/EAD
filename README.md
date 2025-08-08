# 🎓 Sistema EAD Corporativo - Enorsul

Sistema completo de Ensino a Distância (EAD) desenvolvido em HTML, CSS e JavaScript puro, com funcionalidades avançadas para gestão de cursos, usuários e relatórios.

## 🚀 Funcionalidades Principais

### 👨‍💼 Área Administrativa
- **Dashboard Completo**: Visão geral do sistema com estatísticas em tempo real
- **Gestão de Cursos**: Criar, editar, excluir e gerenciar cursos
- **Gestão de Usuários**: Cadastrar, editar e gerenciar colaboradores
- **Relatórios Avançados**: Analytics e métricas de performance
- **Configurações do Sistema**: Personalização completa

### 👨‍🎓 Área do Colaborador
- **Meus Cursos**: Acompanhamento de progresso e cursos inscritos
- **Biblioteca de Cursos**: Catálogo completo de cursos disponíveis
- **Certificados**: Emissão automática de certificados
- **Gamificação**: Sistema de pontos e badges
- **Perfil Completo**: Gestão de dados pessoais

### 🔐 Sistema de Autenticação
- **Login Seguro**: Autenticação por email e senha
- **Controle de Acesso**: Diferentes níveis de permissão
- **Sessões Persistentes**: Login mantido por 24 horas
- **Proteção de Rotas**: Acesso restrito por papel do usuário

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e moderna
- **CSS3**: Design responsivo com Flexbox e Grid
- **JavaScript ES6+**: Funcionalidades avançadas e interativas
- **LocalStorage**: Persistência de dados no navegador
- **Font Awesome**: Ícones profissionais
- **PWA Ready**: Funciona como aplicativo móvel

## 📁 Estrutura do Projeto

```
📦 Sistema EAD
├── 📄 acesso.html              # Página de login e acesso
├── 📄 index.html               # Área administrativa
├── 📄 colaborador.html         # Área do colaborador
├── 📄 test-system.html         # Página de testes
├── 📄 config.js                # Configurações do sistema
├── 📄 manifest.json            # Configuração PWA
├── 📄 sw.js                    # Service Worker
├── 📁 js/
│   ├── 📄 auth-system.js       # Sistema de autenticação
│   ├── 📄 data-manager.js      # Gerenciamento de dados
│   ├── 📄 main.js              # Sistema principal
│   ├── 📄 courses.js           # Gestão de cursos
│   ├── 📄 users.js             # Gestão de usuários
│   ├── 📄 reports.js           # Sistema de relatórios
│   └── 📄 colaborador.js       # Sistema do colaborador
├── 📁 styles/
│   ├── 📄 main.css             # Estilos principais
│   ├── 📄 dashboard.css        # Estilos do dashboard
│   ├── 📄 components.css       # Componentes reutilizáveis
│   └── 📄 colaborador.css      # Estilos do colaborador
└── 📁 images/
    └── 📁 pwa/                 # Ícones PWA
```

## 🚀 Como Usar

### 1. Iniciar o Sistema
```bash
# Navegar para a pasta do projeto
cd "caminho/para/sistema-ead"

# Iniciar servidor local (Python)
python -m http.server 8000

# Ou usar qualquer servidor web local
```

### 2. Acessar o Sistema
- Abrir o navegador e acessar: `http://localhost:8000`
- O sistema redirecionará automaticamente para `acesso.html`

### 3. Credenciais de Teste

#### 👨‍💼 Administrador
- **Email**: `admin@enorsul.com`
- **Senha**: `admin123`
- **Acesso**: Área administrativa completa

#### 👨‍🎓 Colaboradores
- **Email**: `joao.silva@enorsul.com`
- **Senha**: `colab123`
- **Email**: `maria.santos@enorsul.com`
- **Senha**: `colab123`
- **Acesso**: Área do colaborador

## 🔧 Funcionalidades Detalhadas

### Sistema de Autenticação
- ✅ Login seguro com validação
- ✅ Controle de sessão (24 horas)
- ✅ Proteção de rotas por papel
- ✅ Logout automático
- ✅ Redirecionamento inteligente

### Gestão de Cursos
- ✅ Criação de cursos completos
- ✅ Upload de materiais (vídeos, PDFs)
- ✅ Sistema de avaliações
- ✅ Controle de status (ativo/inativo)
- ✅ Categorização e tags

### Gestão de Usuários
- ✅ Cadastro de colaboradores
- ✅ Diferentes departamentos
- ✅ Controle de status
- ✅ Histórico de atividades
- ✅ Sistema de pontos

### Sistema de Relatórios
- ✅ Dashboard com métricas
- ✅ Relatórios de progresso
- ✅ Analytics de cursos
- ✅ Exportação de dados
- ✅ Gráficos interativos

### Gamificação
- ✅ Sistema de pontos
- ✅ Badges e conquistas
- ✅ Ranking de usuários
- ✅ Certificados automáticos
- ✅ Progresso visual

## 🧪 Testando o Sistema

### Página de Testes
Acesse `test-system.html` para:
- ✅ Verificar inicialização dos sistemas
- ✅ Testar autenticação
- ✅ Criar dados de teste
- ✅ Verificar navegação
- ✅ Monitorar status em tempo real

### Testes Automáticos
O sistema inclui verificações automáticas para:
- ✅ Carregamento de scripts
- ✅ Funcionamento do localStorage
- ✅ Sistema de autenticação
- ✅ Gerenciamento de dados
- ✅ Proteção de rotas

## 🔒 Segurança

### Medidas Implementadas
- ✅ Validação de entrada de dados
- ✅ Controle de acesso por papel
- ✅ Proteção contra acesso não autorizado
- ✅ Sessões seguras
- ✅ Logout automático

### Boas Práticas
- ✅ Código limpo e documentado
- ✅ Tratamento de erros
- ✅ Validação de formulários
- ✅ Feedback visual para usuários
- ✅ Interface responsiva

## 📱 PWA (Progressive Web App)

O sistema é compatível com PWA:
- ✅ Manifest configurado
- ✅ Service Worker ativo
- ✅ Ícones para diferentes tamanhos
- ✅ Instalação como app móvel
- ✅ Funcionamento offline básico

## 🎨 Design System

### Cores Principais
- **Primária**: `#667eea` (Azul)
- **Secundária**: `#764ba2` (Roxo)
- **Sucesso**: `#28a745` (Verde)
- **Erro**: `#dc3545` (Vermelho)
- **Aviso**: `#ffc107` (Amarelo)

### Tipografia
- **Fonte Principal**: Segoe UI
- **Fallbacks**: Tahoma, Geneva, Verdana, sans-serif

### Componentes
- ✅ Cards responsivos
- ✅ Modais interativos
- ✅ Formulários validados
- ✅ Botões com estados
- ✅ Notificações toast

## 🔄 Atualizações Recentes

### Correções Implementadas
- ✅ Sistema de autenticação corrigido
- ✅ Proteção de rotas implementada
- ✅ Sincronização de dados melhorada
- ✅ Interface do usuário atualizada
- ✅ Notificações padronizadas
- ✅ Redirecionamento automático
- ✅ Verificação de sessão
- ✅ Tratamento de erros

### Melhorias
- ✅ Código mais robusto
- ✅ Melhor experiência do usuário
- ✅ Sistema mais estável
- ✅ Documentação completa
- ✅ Página de testes

## 🚨 Solução de Problemas

### Problemas Comuns

#### Sistema não carrega
1. Verificar se todos os arquivos estão presentes
2. Usar servidor web local (não abrir diretamente)
3. Verificar console do navegador para erros

#### Login não funciona
1. Verificar credenciais corretas
2. Limpar cache do navegador
3. Verificar se localStorage está disponível

#### Dados não salvam
1. Verificar permissões do navegador
2. Limpar dados corrompidos
3. Usar página de testes para diagnóstico

### Logs e Debug
- Abrir DevTools (F12)
- Verificar Console para erros
- Usar página `test-system.html` para diagnósticos
- Verificar Network para carregamento de arquivos

## 📞 Suporte

Para suporte técnico:
1. Verificar página de testes primeiro
2. Consultar console do navegador
3. Verificar se todos os arquivos estão presentes
4. Testar em navegador diferente

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais e corporativos da Enorsul.

---

**Desenvolvido com ❤️ para a Enorsul** 