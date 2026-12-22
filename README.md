# SecureBank – Banking Application
### Secure CI/CD and Kubernetes Deployment

## Project Overview

SecureBank is a demo banking application developed to demonstrate the implementation of DevOps practices and automated application deployment using cloud and container technologies.

The application provides basic banking operations such as checking account balance, depositing money, and withdrawing money through a web-based interface.

This project integrates multiple DevOps tools to automate source code management, containerization, deployment, infrastructure configuration, and monitoring.

## Technologies Used

| Tool | Purpose |
|---|---|
| Git & GitHub | Source code management |
| Jenkins | CI/CD pipeline automation |
| Docker | Application containerization |
| Docker Hub | Container image repository |
| Kubernetes | Container orchestration |
| Minikube | Local Kubernetes cluster on EC2 |
| Terraform | AWS infrastructure provisioning |
| Ansible | Server configuration management |
| Prometheus | Metrics collection |
| Grafana | Monitoring dashboards |
| AWS EC2 | Cloud hosting environment |
| Node.js & Express | Backend development |
| HTML, CSS & JavaScript | Frontend development |
| Nginx | Frontend web server and reverse proxy |

## Application Features

- View account balance.
- Deposit money.
- Withdraw money.
- Display updated account balance.
- Frontend and backend deployed separately.
- Containerized application deployment using Docker.
- Automated CI/CD deployment through Jenkins.

## Project Architecture

1. Developer pushes application code to GitHub.
2. Jenkins retrieves the latest source code.
3. Jenkins builds separate frontend and backend Docker images.
4. Docker images are pushed to Docker Hub.
5. Kubernetes pulls the images and deploys the application.
6. Terraform manages the AWS Security Group resource.
7. Ansible configures Nginx on the EC2 host.
8. Prometheus collects infrastructure and Kubernetes metrics.
9. Grafana displays monitoring information through dashboards.

## Repository Structure

```text
BankingApplication/
│
├── Backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── Frontend/
│   ├── Dockerfile
│   ├── index.html
│   ├── script.js
│   ├── style.css
│   ├── nginx.conf
│   └── bank-background.png
│
├── k8s/
│   ├── backenddeployment.yaml
│   ├── frontenddeployment.yaml
│   └── service.yaml
│
├── ansible/
│   ├── inventory
│   └── setup.yml
│
├── terraform/
│   ├── main.tf
│   └── .terraform.lock.hcl
│
├── Jenkinsfile
└── README.md
```

## Docker Implementation

Separate Dockerfiles are maintained for the frontend and backend applications.

Build the images:

```bash
docker build -t dharshini299/banking-backend:v2 ./Backend

docker build -t dharshini299/banking-frontend:v3 ./Frontend
```

View images and containers:

```bash
docker images
docker ps -a
```

Push images to Docker Hub:

```bash
docker login

docker push dharshini299/banking-backend:v2

docker push dharshini299/banking-frontend:v3
```

*Note: These are example/manual image tags used during the project. Jenkins uses its configured build-number tags in the automated pipeline.*

## Jenkins CI/CD Pipeline

The Jenkins pipeline automates the application deployment process through the following stages:

1. Checkout source code from GitHub.
2. Build backend Docker image.
3. Build frontend Docker image.
4. Verify Docker images.
5. Push images to Docker Hub.
6. Deploy updated images to Kubernetes.
7. Verify Kubernetes deployment rollout status.

The pipeline is defined in the `Jenkinsfile` stored in the repository.

## Kubernetes Deployment

The application is deployed on a Minikube Kubernetes cluster running on AWS EC2.

- Backend Deployment: 1 replica.
- Frontend Deployment: 2 replicas.
- Backend Service: ClusterIP on port 5000.
- Frontend Service: NodePort on port 30080.

Useful commands:

```bash
minikube status

kubectl get nodes

kubectl get deployments

kubectl get pods

kubectl get services

kubectl rollout status deployment/backend-deployment

kubectl rollout status deployment/frontend-deployment
```

## Terraform – Infrastructure as Code

Terraform is used to define and provision an AWS Security Group resource.

The configuration creates a Security Group named `banking-terraform-sg` in the `ap-south-1` region with an inbound HTTP rule on port 80 and outbound access.

Useful commands:

```bash
terraform init

terraform fmt

terraform validate

terraform plan

terraform apply
```

## Ansible – Configuration Management

Ansible automates Nginx installation and service configuration on the EC2 host.

The inventory targets localhost, and the `setup.yml` playbook installs Nginx and ensures that its service is running and enabled at boot.

Run the playbook:

```bash
ansible-playbook -i ansible/inventory ansible/setup.yml
```

## Prometheus and Grafana Monitoring

Prometheus is installed in the Kubernetes monitoring namespace to collect infrastructure and Kubernetes metrics.

Monitoring components include:

- Node Exporter – Collects host-level metrics.
- Kube State Metrics –
