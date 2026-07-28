pipeline {
    agent any

    environment {
        AWS_REGION = 'us-east-1' // Change to your bucket region if different
        S3_BUCKET  = 's3://chatpie'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install & Build') {
            steps {
                script {
                    if (fileExists('package.json')) {
                        sh 'npm install'
                        sh 'npm run build'
                    } else {
                        echo 'No package.json found. Skipping build stage...'
                    }
                }
            }
        }

        stage('Deploy to S3') {
            steps {
                // Binding specifically for 'AWS Credentials' type
                withCredentials([[
                    $class: 'AmazonWebServicesCredentialsBinding',
                    credentialsId: 'aws-credentials-id',
                    accessKeyVariable: 'AWS_ACCESS_KEY_ID',
                    secretKeyVariable: 'AWS_SECRET_ACCESS_KEY'
                ]]) {
                    script {
                        def BUILD_DIR = '.'
                        if (fileExists('dist')) {
                            BUILD_DIR = 'dist'
                        } else if (fileExists('build')) {
                            BUILD_DIR = 'build'
                        }

                        echo "Deploying ${BUILD_DIR} to ${env.S3_BUCKET}..."

                        sh """
                            aws s3 sync ${BUILD_DIR} ${env.S3_BUCKET} \
                                --region ${env.AWS_REGION} \
                                --delete
                        """
                    }
                }
            }
        }
    }

    post {
        success {
            echo 'Deployment successful!'
        }
        failure {
            echo 'Pipeline failed.'
        }
    }
}
