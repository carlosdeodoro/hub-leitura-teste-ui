pipeline {
    agent any
    tools { nodejs "nodejs" }

    stages {
        stage('Clone Repository') {
            steps {
                bat 'rm -rf hub-de-leitura-integrado2 || true'
                git branch: 'main', url: 'https://github.com/carlosdeodoro/hub-de-leitura-integrado2.git'
            }
        }
        stage('Install Dependencies') {
            steps {
               dir('hub-de-leitura-integrado2') {
                    bat 'npm install'
                    bat 'nohup npm start &'
                }
            }
        }
        stage('Clone Repository test') {
            steps {
                bat 'rm -rf hub-leitura-teste-ui || true'
                git branch: 'main', url: 'https://github.com/carlosdeodoro/hub-leitura-teste-ui.git'
            }
        }
        stage('Install Dependencies test') {
            steps {
                dir('hub-leitura-teste-ui') {
                    bat 'npm install'
                }
            }
        }
        stage('Run Tests') {
            steps {
                dir('hub-leitura-teste-ui') {
                    bat 'npm test'
                }
            }
        }
    }

    post { 
        always {
            bat 'pkill -f node || true'
        }
    }
}