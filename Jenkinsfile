pipeline {
    agent any
    tools { nodejs "nodejs" }

    stages {
        stage('Clone Repository') {
            steps {
                git branch: 'main', url: 'https://github.com/carlosdeodoro/hub-de-leitura-integrado2.git'
            }
        }
        stage('Install Dependencies') {
            steps {
                bat 'npm install'
                bat 'npm start'
            }
        }
    }
}