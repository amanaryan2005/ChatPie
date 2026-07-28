stage('Deploy to S3') {
    steps {
        withCredentials([[
            $class: 'AmazonWebServicesCredentialsBinding',
            credentialsId: 'aws-credentials-id',
            accessKeyVariable: 'AWS_ACCESS_KEY_ID',
            secretKeyVariable: 'AWS_SECRET_ACCESS_KEY'
        ]]) {
            script {
                // 1. Verify AWS CLI is installed on Jenkins host
                def awsCheck = isUnix() ? sh(script: 'aws --version', returnStatus: true) : bat(script: 'aws --version', returnStatus: true)
                if (awsCheck != 0) {
                    error "AWS CLI is not installed or not in PATH on the Jenkins server!"
                }

                // 2. Resolve source directory (dist, build, or root)
                def TARGET_DIR = '.'
                if (fileExists('dist')) {
                    TARGET_DIR = 'dist'
                } else if (fileExists('build')) {
                    TARGET_DIR = 'build'
                }

                echo "Syncing target directory '${TARGET_DIR}' to S3..."

                // 3. Execute command with double quotes for Windows safety
                if (isUnix()) {
                    sh "aws s3 sync ${TARGET_DIR} ${env.S3_BUCKET} --region ${env.AWS_REGION} --delete"
                } else {
                    bat "aws s3 sync ${TARGET_DIR} ${env.S3_BUCKET} --region ${env.AWS_REGION} --delete"
                }
            }
        }
    }
}
