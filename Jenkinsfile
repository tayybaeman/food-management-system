pipeline {
    agent any

    environment {
        DOCKER_IMAGE = "tayybaeman/food-app:latest"
        DOCKER_CREDENTIALS = "dockerhub-credentials-id"
        GIT_REPO = "https://github.com/tayybaeman/food-mangement.git"
        GRAFANA_PASSWORD = "NewStrongPassword123"
    }

    stages {
        stage('Checkout SCM') {
            steps {
                git url: "${GIT_REPO}", branch: 'main'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh "docker build -t ${DOCKER_IMAGE} ."
            }
        }

        stage('Push Docker Image') {
            steps {
                withCredentials([usernamePassword(credentialsId: "${DOCKER_CREDENTIALS}", usernameVariable: 'USER', passwordVariable: 'PASS')]) {
                    sh "echo $PASS | docker login -u $USER --password-stdin"
                    sh "docker push ${DOCKER_IMAGE}"
                }
            }
        }

        stage('Deploy App Container') {
            steps {
                sh '''
                docker stop food-app-demo || true
                docker rm food-app-demo || true
                docker run -d -p 4000:3000 --name food-app-demo --restart unless-stopped ${DOCKER_IMAGE}
                '''
            }
        }

        stage('Deploy Prometheus') {
            steps {
                sh '''
                docker stop prometheus || true
                docker rm prometheus || true
                docker run -d -p 9091:9090 --name prometheus -v ${WORKSPACE}/prometheus.yml:/etc/prometheus/prometheus.yml prom/prometheus
                '''
            }
        }

        stage('Deploy Grafana') {
            steps {
                sh '''
                docker stop grafana || true
                docker rm grafana || true
                docker run -d -p 3001:3000 --name grafana \
                -e GF_SECURITY_ADMIN_USER=admin \
                -e GF_SECURITY_ADMIN_PASSWORD=${GRAFANA_PASSWORD} \
                grafana/grafana
                '''
            }
        }
    }

    post {
        success {
            echo "✅ Pipeline completed successfully!"
            echo "App: http://<your-server-ip>:4000"
            echo "Prometheus: http://<your-server-ip>:9091"
            echo "Grafana: http://<your-server-ip>:3001 (admin/${GRAFANA_PASSWORD})"
        }
        failure {
            echo "❌ Pipeline failed. Check logs for errors."
        }
    }
}
