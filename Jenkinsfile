pipeline {
    agent any

    stages {
        stage('Deploy to S3') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'aws-credentials-id', 
                    usernameVariable: 'AWS_ACCESS_KEY_ID', 
                    passwordVariable: 'AWS_SECRET_ACCESS_KEY'
                )]) {
                    sh 'aws s3 sync dist/ s3://chatpie --region us-east-1 --delete'
                }
            }
        }
    }
}
