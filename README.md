# prueba_tecnica_ks2
Solución Full Stack desarrollada como prueba técnica de selección. El sistema implementa un módulo robusto de gestión de usuarios con control de acceso y un CRUD completo para la administración y filtrado avanzado de propiedades inmobiliarias, utilizando una arquitectura moderna con React en el frontend, y un backend sólido construido con Node.js, Express y PostgreSQL.

# Configuraciones 

# 1 Requisitos Previos
- **Node.js v18 o superior** (recomendado v20 o v22)
- **Gestor de Paquetes** pnpm (instalar con `iwr https://get.pnpm.io/install.ps1 -useb | iex` en PowerShell como admin)
- **Base de Datos** PostgreSQL (crear una base de datos vacía)

 # Frontend 
- Desde la terminal ingrese a la carpeta del frontend con el comando "cd frontend"
- Ya en la carpeta escriba el comando pnpm install
- Inicie el servidor con el comando "pnpm run dev"

# Backend 
- Entre desde la terminal a la carpeta del backend con el comando "cd backend" 
- Cree en la carpeta raiz el archivo .env puede ingresar el comando "touch .env" o tambien desde la PowerShell o el cmd con el comando "New-Item .env"
- Una vez creado el archivo en la misma carperta ingrese el comando "pnpm install" para la instalacion de las dependencias
- Luego de haberse instalado las dependencias ingrese el comando "pnpm run dev" para iniciar el servidor 

# Configuracion de variables de entorno
Copie y pegue la configuracion en el archivo .env
# Configuracion del puerto
PORT= 3000

# Configuracion de la base de datos
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=root
DB_NAME=real_estate_management
DB_PORT=5432

# Configuracion de JWT
JWT_SECRET= bbf4da8e2d47a93424a2350a5499930b73d03f1650fe13a969df7a11bce3b726

# Usuario de prueba
email: juan@gmail.com
password: 123456789