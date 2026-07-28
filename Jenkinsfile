pipeline {
    agent any
    environment {
        // 'aws-credentials-id' matches the ID you set in Jenkins
        AWS_CRED = credentials('aws-credentials-id') 
    }
    stages {
        stage('Deploy') {
            steps {
                withAWS(credentials: 'aws-credentials-id', region: 'us-east-1') {
                    sh 'aws s3 sync dist/ s3://chatpie --delete'
                }
            }
        }
    }
}
