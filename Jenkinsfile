pipeline {
    agent any
    tools { nodejs "nodejs" }

    stages {
        stage('Clone Repository') {
            steps {
                bat ''' 
                    if exist hub-de-leitura-integrado2 rmdir /s /q hub-de-leitura-integrado2
                    git clone https://github.com/carlosdeodoro/hub-de-leitura-integrado2.git
                '''
            }
        }
        stage('Install Dependencies') {
            steps {
               dir('hub-de-leitura-integrado2') {
                    bat '''
                        call npm install
                        start /B npm start
                    '''
                }
            }
        }
        stage('Clone Repository test') {
            steps {
                bat ''' 
                    if exist hub-leitura-teste-ui rmdir /s /q hub-leitura-teste-ui
                    git clone https://github.com/carlosdeodoro/hub-leitura-teste-ui.git
                '''
            }
        }
        stage('Install Dependencies test') {
            steps {
                dir('hub-leitura-teste-ui') {
                    bat '''
                        call npm install
                    '''
                }
            }
        }
        stage('Run Tests') {
            steps {
                dir('hub-leitura-teste-ui') {
                    bat 'call npm test'
                }
            }
        }
    }

    post { 
        always {
            dir('hub-de-leitura-teste-ui2') {
                archiveArtifacts artifacts: 'cypress/screenshots/**/*.*,cypress/videos/**/*.*', allowEmptyArchive: true
                allure includeProperties: false, jdk: '', results: [[ path: 'allure-report']]
            }
            bat 'taskkill /F /IM node.exe || exit 0'
        }
    }
}