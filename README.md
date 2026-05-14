# 🚀 Distributed Tracing Demo (Jaeger + OpenTelemetry)

Este projeto demonstra um fluxo real de **Rastreio Distribuído** atravessando três camadas: **Frontend** -> **Backend Gateway** -> **Microserviço de Inventário**.

## 🛠️ Requisitos
- **Node.js** (v18 ou superior)
- **Jaeger** (v2.x recomendado)

---

## 🏁 Como Iniciar o Projeto

### 1. Subir o Servidor Jaeger
Como você está usando o **Jaeger v2**, ele exige o arquivo de configuração `jaeger-config.yaml` que está na raiz deste projeto.

Abra um terminal na pasta do seu executável `jaeger.exe` e rode:
```powershell
.\jaeger.exe --config "C:\CAMINHO\PARA\O\PROJETO\jaeger-config.yaml"
```
*Mantenha este terminal aberto. O Jaeger UI estará em: [http://127.0.0.1:16686](http://127.0.0.1:16686)*

---

### 2. Instalar Dependências (Apenas na primeira vez)
Você precisa instalar as bibliotecas em cada uma das 3 pastas:

```powershell
# No terminal raiz do projeto
cd frontend && npm install && cd ..
cd backend && npm install && cd ..
cd service-inventory && npm install && cd ..
```

---

### 3. Executar os Serviços (4 Terminais Separados)

Você precisará de **4 janelas de terminal** rodando simultaneamente:

**Terminal 1: Jaeger**
(Já iniciado no passo 1)

**Terminal 2: Microserviço de Inventário (Porta 3001)**
```powershell
cd service-inventory
$env:OTEL_SERVICE_NAME="inventory-service"; node -r ./instrumentation.js index.js
```

**Terminal 3: Backend Gateway (Porta 3000)**
```powershell
cd backend
$env:OTEL_SERVICE_NAME="backend-gateway"; node -r ./instrumentation.js index.js
```

**Terminal 4: Frontend (Porta 5173)**
```powershell
cd frontend
npm run dev
```

---

## 🔍 Como Testar
1.  Acesse o **Frontend**: [http://127.0.0.1:5173](http://127.0.0.1:5173)
2.  Clique no botão **"Launch Distributed Request"**.
3.  Acesse o **Jaeger UI**: [http://127.0.0.1:16686](http://127.0.0.1:16686)
4.  No menu **Service**, selecione `react-frontend` ou `backend-gateway` e clique em **Find Traces**.
5.  Clique no rastro encontrado para ver a "escada" de execução entre os serviços.

## 📁 Estrutura do Projeto
- `/frontend`: Aplicação React com instrumentação Web.
- `/backend`: API Gateway que recebe a ordem e chama o inventário.
- `/service-inventory`: Microserviço que simula validação de estoque (com atraso de 100ms).
- `jaeger-config.yaml`: Configuração necessária para rodar o Jaeger v2 localmente.
