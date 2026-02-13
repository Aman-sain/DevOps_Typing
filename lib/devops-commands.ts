export interface DevOpsCommand {
    id: string;
    command: string;
    tool: string;
    category: string;
    difficulty: 'easy' | 'medium' | 'hard';
    description: string;
    example: string;
}

export const devopsCommands: DevOpsCommand[] = [
    // Kubernetes (k8s)
    { id: 'k8s-1', command: 'kubectl get pods -n production', tool: 'Kubernetes', category: 'Container Orchestration', difficulty: 'easy', description: 'List all pods in production namespace', example: 'kubectl get pods -n production' },
    { id: 'k8s-2', command: 'kubectl describe deployment nginx-deployment', tool: 'Kubernetes', category: 'Container Orchestration', difficulty: 'medium', description: 'Show details of nginx deployment', example: 'kubectl describe deployment nginx-deployment' },
    { id: 'k8s-3', command: 'kubectl apply -f deployment.yaml', tool: 'Kubernetes', category: 'Container Orchestration', difficulty: 'easy', description: 'Apply deployment configuration', example: 'kubectl apply -f app.yaml' },
    { id: 'k8s-4', command: 'kubectl logs -f pod-name --tail=100', tool: 'Kubernetes', category: 'Container Orchestration', difficulty: 'medium', description: 'Follow logs from a pod', example: 'kubectl logs -f nginx-pod --tail=100' },
    { id: 'k8s-5', command: 'kubectl exec -it pod-name -- /bin/bash', tool: 'Kubernetes', category: 'Container Orchestration', difficulty: 'medium', description: 'Execute bash in a pod', example: 'kubectl exec -it nginx-pod -- /bin/bash' },
    { id: 'k8s-6', command: 'kubectl scale deployment nginx --replicas=5', tool: 'Kubernetes', category: 'Container Orchestration', difficulty: 'medium', description: 'Scale deployment to 5 replicas', example: 'kubectl scale deployment web --replicas=5' },
    { id: 'k8s-7', command: 'kubectl rollout status deployment/nginx', tool: 'Kubernetes', category: 'Container Orchestration', difficulty: 'medium', description: 'Check rollout status', example: 'kubectl rollout status deployment/web' },
    { id: 'k8s-8', command: 'kubectl get nodes -o wide', tool: 'Kubernetes', category: 'Container Orchestration', difficulty: 'easy', description: 'List all nodes with details', example: 'kubectl get nodes -o wide' },

    // Docker
    { id: 'docker-1', command: 'docker build -t myapp:latest .', tool: 'Docker', category: 'Containerization', difficulty: 'easy', description: 'Build Docker image', example: 'docker build -t webapp:v1.0 .' },
    { id: 'docker-2', command: 'docker run -d -p 8080:80 nginx', tool: 'Docker', category: 'Containerization', difficulty: 'easy', description: 'Run nginx container', example: 'docker run -d -p 3000:80 nginx' },
    { id: 'docker-3', command: 'docker ps -a', tool: 'Docker', category: 'Containerization', difficulty: 'easy', description: 'List all containers', example: 'docker ps -a' },
    { id: 'docker-4', command: 'docker exec -it container_name bash', tool: 'Docker', category: 'Containerization', difficulty: 'medium', description: 'Execute bash in container', example: 'docker exec -it nginx bash' },
    { id: 'docker-5', command: 'docker-compose up -d', tool: 'Docker', category: 'Containerization', difficulty: 'easy', description: 'Start services with docker-compose', example: 'docker-compose up -d' },
    { id: 'docker-6', command: 'docker logs -f --tail 100 container_name', tool: 'Docker', category: 'Containerization', difficulty: 'medium', description: 'Follow container logs', example: 'docker logs -f --tail 100 nginx' },
    { id: 'docker-7', command: 'docker system prune -a --volumes', tool: 'Docker', category: 'Containerization', difficulty: 'hard', description: 'Clean up Docker system', example: 'docker system prune -a --volumes' },
    { id: 'docker-8', command: 'docker network create my-network', tool: 'Docker', category: 'Containerization', difficulty: 'medium', description: 'Create Docker network', example: 'docker network create app-network' },

    // Git
    { id: 'git-1', command: 'git clone https://github.com/user/repo.git', tool: 'Git', category: 'Version Control', difficulty: 'easy', description: 'Clone repository', example: 'git clone https://github.com/user/repo.git' },
    { id: 'git-2', command: 'git commit -m "feat: add new feature"', tool: 'Git', category: 'Version Control', difficulty: 'easy', description: 'Commit with message', example: 'git commit -m "fix: bug fix"' },
    { id: 'git-3', command: 'git push origin main', tool: 'Git', category: 'Version Control', difficulty: 'easy', description: 'Push to main branch', example: 'git push origin main' },
    { id: 'git-4', command: 'git checkout -b feature/new-feature', tool: 'Git', category: 'Version Control', difficulty: 'medium', description: 'Create and switch to new branch', example: 'git checkout -b feature/login' },
    { id: 'git-5', command: 'git rebase -i HEAD~3', tool: 'Git', category: 'Version Control', difficulty: 'hard', description: 'Interactive rebase last 3 commits', example: 'git rebase -i HEAD~3' },
    { id: 'git-6', command: 'git stash save "work in progress"', tool: 'Git', category: 'Version Control', difficulty: 'medium', description: 'Stash changes with message', example: 'git stash save "WIP: feature"' },
    { id: 'git-7', command: 'git log --oneline --graph --all', tool: 'Git', category: 'Version Control', difficulty: 'medium', description: 'Show commit graph', example: 'git log --oneline --graph --all' },
    { id: 'git-8', command: 'git cherry-pick abc123', tool: 'Git', category: 'Version Control', difficulty: 'hard', description: 'Cherry-pick a commit', example: 'git cherry-pick abc123' },

    // Terraform
    { id: 'tf-1', command: 'terraform init', tool: 'Terraform', category: 'Infrastructure as Code', difficulty: 'easy', description: 'Initialize Terraform', example: 'terraform init' },
    { id: 'tf-2', command: 'terraform plan -out=tfplan', tool: 'Terraform', category: 'Infrastructure as Code', difficulty: 'medium', description: 'Create execution plan', example: 'terraform plan -out=tfplan' },
    { id: 'tf-3', command: 'terraform apply tfplan', tool: 'Terraform', category: 'Infrastructure as Code', difficulty: 'medium', description: 'Apply execution plan', example: 'terraform apply tfplan' },
    { id: 'tf-4', command: 'terraform destroy -auto-approve', tool: 'Terraform', category: 'Infrastructure as Code', difficulty: 'hard', description: 'Destroy infrastructure', example: 'terraform destroy -auto-approve' },
    { id: 'tf-5', command: 'terraform state list', tool: 'Terraform', category: 'Infrastructure as Code', difficulty: 'medium', description: 'List resources in state', example: 'terraform state list' },
    { id: 'tf-6', command: 'terraform import aws_instance.example i-1234567890abcdef0', tool: 'Terraform', category: 'Infrastructure as Code', difficulty: 'hard', description: 'Import existing resource', example: 'terraform import aws_instance.web i-abc123' },

    // AWS CLI
    { id: 'aws-1', command: 'aws s3 ls s3://my-bucket/', tool: 'AWS CLI', category: 'Cloud Provider', difficulty: 'easy', description: 'List S3 bucket contents', example: 'aws s3 ls s3://my-bucket/' },
    { id: 'aws-2', command: 'aws ec2 describe-instances', tool: 'AWS CLI', category: 'Cloud Provider', difficulty: 'medium', description: 'Describe EC2 instances', example: 'aws ec2 describe-instances' },
    { id: 'aws-3', command: 'aws ecs update-service --cluster my-cluster --service my-service --force-new-deployment', tool: 'AWS CLI', category: 'Cloud Provider', difficulty: 'hard', description: 'Force ECS service deployment', example: 'aws ecs update-service --cluster prod --service web --force-new-deployment' },
    { id: 'aws-4', command: 'aws logs tail /aws/lambda/my-function --follow', tool: 'AWS CLI', category: 'Cloud Provider', difficulty: 'medium', description: 'Tail Lambda logs', example: 'aws logs tail /aws/lambda/api --follow' },
    { id: 'aws-5', command: 'aws cloudformation deploy --template-file template.yaml --stack-name my-stack', tool: 'AWS CLI', category: 'Cloud Provider', difficulty: 'hard', description: 'Deploy CloudFormation stack', example: 'aws cloudformation deploy --template-file infra.yaml --stack-name prod-stack' },

    // Ansible
    { id: 'ansible-1', command: 'ansible-playbook -i inventory playbook.yml', tool: 'Ansible', category: 'Configuration Management', difficulty: 'medium', description: 'Run Ansible playbook', example: 'ansible-playbook -i hosts deploy.yml' },
    { id: 'ansible-2', command: 'ansible all -m ping', tool: 'Ansible', category: 'Configuration Management', difficulty: 'easy', description: 'Ping all hosts', example: 'ansible all -m ping' },
    { id: 'ansible-3', command: 'ansible-vault encrypt secrets.yml', tool: 'Ansible', category: 'Configuration Management', difficulty: 'medium', description: 'Encrypt file with vault', example: 'ansible-vault encrypt secrets.yml' },
    { id: 'ansible-4', command: 'ansible-galaxy install geerlingguy.docker', tool: 'Ansible', category: 'Configuration Management', difficulty: 'medium', description: 'Install Ansible role', example: 'ansible-galaxy install geerlingguy.docker' },

    // Helm
    { id: 'helm-1', command: 'helm install myapp ./chart', tool: 'Helm', category: 'Package Manager', difficulty: 'medium', description: 'Install Helm chart', example: 'helm install webapp ./chart' },
    { id: 'helm-2', command: 'helm upgrade --install myapp ./chart -f values.yaml', tool: 'Helm', category: 'Package Manager', difficulty: 'hard', description: 'Upgrade or install chart', example: 'helm upgrade --install api ./chart -f prod-values.yaml' },
    { id: 'helm-3', command: 'helm list -n production', tool: 'Helm', category: 'Package Manager', difficulty: 'easy', description: 'List Helm releases', example: 'helm list -n production' },
    { id: 'helm-4', command: 'helm rollback myapp 1', tool: 'Helm', category: 'Package Manager', difficulty: 'medium', description: 'Rollback to revision 1', example: 'helm rollback webapp 1' },

    // Jenkins
    { id: 'jenkins-1', command: 'jenkins-cli build my-job -p BRANCH=main', tool: 'Jenkins', category: 'CI/CD', difficulty: 'medium', description: 'Trigger Jenkins build', example: 'jenkins-cli build deploy -p ENV=prod' },
    { id: 'jenkins-2', command: 'jenkins-cli console my-job 123', tool: 'Jenkins', category: 'CI/CD', difficulty: 'medium', description: 'View console output', example: 'jenkins-cli console build-job 123' },

    // GitHub CLI
    { id: 'gh-1', command: 'gh pr create --title "New feature" --body "Description"', tool: 'GitHub CLI', category: 'Version Control', difficulty: 'medium', description: 'Create pull request', example: 'gh pr create --title "Add login" --body "Implements auth"' },
    { id: 'gh-2', command: 'gh workflow run ci.yml', tool: 'GitHub CLI', category: 'CI/CD', difficulty: 'easy', description: 'Run GitHub workflow', example: 'gh workflow run ci.yml' },
    { id: 'gh-3', command: 'gh repo clone user/repo', tool: 'GitHub CLI', category: 'Version Control', difficulty: 'easy', description: 'Clone repository', example: 'gh repo clone user/myapp' },

    // Azure CLI
    { id: 'az-1', command: 'az vm list --output table', tool: 'Azure CLI', category: 'Cloud Provider', difficulty: 'medium', description: 'List virtual machines', example: 'az vm list --output table' },
    { id: 'az-2', command: 'az aks get-credentials --resource-group myRG --name myAKS', tool: 'Azure CLI', category: 'Cloud Provider', difficulty: 'hard', description: 'Get AKS credentials', example: 'az aks get-credentials --resource-group prod-rg --name prod-aks' },
    { id: 'az-3', command: 'az group create --name myRG --location eastus', tool: 'Azure CLI', category: 'Cloud Provider', difficulty: 'medium', description: 'Create resource group', example: 'az group create --name prod-rg --location eastus' },

    // Google Cloud CLI
    { id: 'gcloud-1', command: 'gcloud compute instances list', tool: 'Google Cloud CLI', category: 'Cloud Provider', difficulty: 'medium', description: 'List compute instances', example: 'gcloud compute instances list' },
    { id: 'gcloud-2', command: 'gcloud container clusters get-credentials my-cluster --zone us-central1-a', tool: 'Google Cloud CLI', category: 'Cloud Provider', difficulty: 'hard', description: 'Get GKE credentials', example: 'gcloud container clusters get-credentials prod-cluster --zone us-central1-a' },
    { id: 'gcloud-3', command: 'gcloud builds submit --tag gcr.io/project/image', tool: 'Google Cloud CLI', category: 'Cloud Provider', difficulty: 'medium', description: 'Build container image', example: 'gcloud builds submit --tag gcr.io/myproject/webapp' },

    // Prometheus
    { id: 'prom-1', command: 'promtool check config prometheus.yml', tool: 'Prometheus', category: 'Monitoring', difficulty: 'medium', description: 'Validate Prometheus config', example: 'promtool check config prometheus.yml' },
    { id: 'prom-2', command: 'promtool query instant http://localhost:9090 "up"', tool: 'Prometheus', category: 'Monitoring', difficulty: 'hard', description: 'Execute instant query', example: 'promtool query instant http://localhost:9090 "up"' },

    // Vault
    { id: 'vault-1', command: 'vault kv put secret/myapp password=secret123', tool: 'Vault', category: 'Security', difficulty: 'medium', description: 'Store secret in Vault', example: 'vault kv put secret/api key=abc123' },
    { id: 'vault-2', command: 'vault kv get secret/myapp', tool: 'Vault', category: 'Security', difficulty: 'easy', description: 'Retrieve secret from Vault', example: 'vault kv get secret/myapp' },
    { id: 'vault-3', command: 'vault token create -policy=myapp', tool: 'Vault', category: 'Security', difficulty: 'hard', description: 'Create Vault token', example: 'vault token create -policy=admin' },

    // Nginx
    { id: 'nginx-1', command: 'nginx -t', tool: 'Nginx', category: 'Web Server', difficulty: 'easy', description: 'Test Nginx configuration', example: 'nginx -t' },
    { id: 'nginx-2', command: 'nginx -s reload', tool: 'Nginx', category: 'Web Server', difficulty: 'easy', description: 'Reload Nginx configuration', example: 'nginx -s reload' },

    // systemctl
    { id: 'systemctl-1', command: 'systemctl restart nginx', tool: 'systemctl', category: 'System Management', difficulty: 'easy', description: 'Restart Nginx service', example: 'systemctl restart nginx' },
    { id: 'systemctl-2', command: 'systemctl status docker', tool: 'systemctl', category: 'System Management', difficulty: 'easy', description: 'Check Docker service status', example: 'systemctl status docker' },
    { id: 'systemctl-3', command: 'systemctl enable --now postgresql', tool: 'systemctl', category: 'System Management', difficulty: 'medium', description: 'Enable and start PostgreSQL', example: 'systemctl enable --now postgresql' },

    // ArgoCD
    { id: 'argocd-1', command: 'argocd app sync myapp', tool: 'ArgoCD', category: 'CI/CD', difficulty: 'medium', description: 'Sync ArgoCD application', example: 'argocd app sync webapp' },
    { id: 'argocd-2', command: 'argocd app get myapp', tool: 'ArgoCD', category: 'CI/CD', difficulty: 'easy', description: 'Get application details', example: 'argocd app get myapp' },
    { id: 'argocd-3', command: 'argocd app rollback myapp 123', tool: 'ArgoCD', category: 'CI/CD', difficulty: 'hard', description: 'Rollback to revision', example: 'argocd app rollback webapp 123' },

    // Istio
    { id: 'istio-1', command: 'istioctl analyze', tool: 'Istio', category: 'Service Mesh', difficulty: 'medium', description: 'Analyze Istio configuration', example: 'istioctl analyze' },
    { id: 'istio-2', command: 'istioctl proxy-status', tool: 'Istio', category: 'Service Mesh', difficulty: 'medium', description: 'Check proxy status', example: 'istioctl proxy-status' },

    // Redis
    { id: 'redis-1', command: 'redis-cli ping', tool: 'Redis', category: 'Database', difficulty: 'easy', description: 'Ping Redis server', example: 'redis-cli ping' },
    { id: 'redis-2', command: 'redis-cli --scan --pattern "user:*"', tool: 'Redis', category: 'Database', difficulty: 'medium', description: 'Scan keys with pattern', example: 'redis-cli --scan --pattern "session:*"' },

    // PostgreSQL
    { id: 'psql-1', command: 'psql -U postgres -d mydb', tool: 'PostgreSQL', category: 'Database', difficulty: 'easy', description: 'Connect to database', example: 'psql -U postgres -d production' },
    { id: 'psql-2', command: 'pg_dump -U postgres mydb > backup.sql', tool: 'PostgreSQL', category: 'Database', difficulty: 'medium', description: 'Backup database', example: 'pg_dump -U postgres prod > backup.sql' },

    // MongoDB
    { id: 'mongo-1', command: 'mongodump --db mydb --out /backup/', tool: 'MongoDB', category: 'Database', difficulty: 'medium', description: 'Backup MongoDB database', example: 'mongodump --db production --out /backup/' },
    { id: 'mongo-2', command: 'mongorestore --db mydb /backup/mydb/', tool: 'MongoDB', category: 'Database', difficulty: 'medium', description: 'Restore MongoDB database', example: 'mongorestore --db prod /backup/prod/' },

    // Podman
    { id: 'podman-1', command: 'podman run -d -p 8080:80 nginx', tool: 'Podman', category: 'Containerization', difficulty: 'easy', description: 'Run container with Podman', example: 'podman run -d -p 8080:80 nginx' },
    { id: 'podman-2', command: 'podman pod create --name mypod', tool: 'Podman', category: 'Containerization', difficulty: 'medium', description: 'Create Podman pod', example: 'podman pod create --name webapp-pod' },

    // Grafana
    { id: 'grafana-1', command: 'grafana-cli plugins install grafana-piechart-panel', tool: 'Grafana', category: 'Monitoring', difficulty: 'medium', description: 'Install Grafana plugin', example: 'grafana-cli plugins install grafana-clock-panel' },

    // Consul
    { id: 'consul-1', command: 'consul members', tool: 'Consul', category: 'Service Discovery', difficulty: 'easy', description: 'List Consul cluster members', example: 'consul members' },
    { id: 'consul-2', command: 'consul kv put config/app/port 8080', tool: 'Consul', category: 'Service Discovery', difficulty: 'medium', description: 'Store key-value in Consul', example: 'consul kv put config/api/port 3000' },

    // Linkerd
    { id: 'linkerd-1', command: 'linkerd check', tool: 'Linkerd', category: 'Service Mesh', difficulty: 'easy', description: 'Check Linkerd installation', example: 'linkerd check' },
    { id: 'linkerd-2', command: 'linkerd inject deployment.yaml | kubectl apply -f -', tool: 'Linkerd', category: 'Service Mesh', difficulty: 'hard', description: 'Inject Linkerd proxy', example: 'linkerd inject app.yaml | kubectl apply -f -' },

    // Pulumi
    { id: 'pulumi-1', command: 'pulumi up', tool: 'Pulumi', category: 'Infrastructure as Code', difficulty: 'medium', description: 'Deploy Pulumi stack', example: 'pulumi up' },
    { id: 'pulumi-2', command: 'pulumi stack output', tool: 'Pulumi', category: 'Infrastructure as Code', difficulty: 'easy', description: 'Show stack outputs', example: 'pulumi stack output' },

    // GitLab CLI
    { id: 'glab-1', command: 'glab mr create --title "New feature"', tool: 'GitLab CLI', category: 'Version Control', difficulty: 'medium', description: 'Create merge request', example: 'glab mr create --title "Add auth"' },
    { id: 'glab-2', command: 'glab pipeline ci view', tool: 'GitLab CLI', category: 'CI/CD', difficulty: 'easy', description: 'View pipeline', example: 'glab pipeline ci view' },

    // Kustomize
    { id: 'kustomize-1', command: 'kustomize build overlays/production', tool: 'Kustomize', category: 'Configuration Management', difficulty: 'medium', description: 'Build Kustomize overlay', example: 'kustomize build overlays/production' },
    { id: 'kustomize-2', command: 'kubectl apply -k overlays/production', tool: 'Kustomize', category: 'Configuration Management', difficulty: 'medium', description: 'Apply Kustomize configuration', example: 'kubectl apply -k overlays/prod' },

    // Linux
    { id: 'linux-1', command: 'grep -r "error" /var/log/', tool: 'Linux', category: 'System Administration', difficulty: 'easy', description: 'Search for text in files recursively', example: 'grep -r "failed" /var/log/' },
    { id: 'linux-2', command: 'find /var/log -name "*.log" -mtime +7 -delete', tool: 'Linux', category: 'System Administration', difficulty: 'hard', description: 'Find and delete old log files', example: 'find /tmp -name "*.tmp" -mtime +30 -delete' },
    { id: 'linux-3', command: 'tar -czf backup.tar.gz /home/user/', tool: 'Linux', category: 'System Administration', difficulty: 'medium', description: 'Create compressed archive', example: 'tar -czf app-backup.tar.gz /var/www/' },
    { id: 'linux-4', command: 'chmod 755 script.sh', tool: 'Linux', category: 'System Administration', difficulty: 'easy', description: 'Change file permissions', example: 'chmod 755 deploy.sh' },
    { id: 'linux-5', command: 'chown -R www-data:www-data /var/www/', tool: 'Linux', category: 'System Administration', difficulty: 'medium', description: 'Change file ownership recursively', example: 'chown -R nginx:nginx /var/www/html/' },
    { id: 'linux-6', command: 'df -h', tool: 'Linux', category: 'System Administration', difficulty: 'easy', description: 'Display disk space usage', example: 'df -h' },
    { id: 'linux-7', command: 'top -u username', tool: 'Linux', category: 'System Administration', difficulty: 'easy', description: 'Monitor processes for specific user', example: 'top -u nginx' },
    { id: 'linux-8', command: 'netstat -tulpn | grep LISTEN', tool: 'Linux', category: 'System Administration', difficulty: 'medium', description: 'Show listening ports', example: 'netstat -tulpn | grep LISTEN' },
    { id: 'linux-9', command: 'rsync -avz /source/ user@remote:/destination/', tool: 'Linux', category: 'System Administration', difficulty: 'hard', description: 'Sync files to remote server', example: 'rsync -avz /var/www/ backup@server:/backups/' },
    { id: 'linux-10', command: 'awk \'{print $1}\' access.log | sort | uniq -c | sort -rn | head -10', tool: 'Linux', category: 'System Administration', difficulty: 'hard', description: 'Analyze log file for top IPs', example: 'awk \'{print $1}\' nginx.log | sort | uniq -c | sort -rn | head -10' },
];

export function getRandomCommand(): DevOpsCommand {
    return devopsCommands[Math.floor(Math.random() * devopsCommands.length)];
}

export function getCommandsByTool(tool: string): DevOpsCommand[] {
    return devopsCommands.filter(cmd => cmd.tool === tool);
}

export function getCommandsByDifficulty(difficulty: 'easy' | 'medium' | 'hard'): DevOpsCommand[] {
    return devopsCommands.filter(cmd => cmd.difficulty === difficulty);
}

export function getCommandsByCategory(category: string): DevOpsCommand[] {
    return devopsCommands.filter(cmd => cmd.category === category);
}

export function getAllTools(): string[] {
    return Array.from(new Set(devopsCommands.map(cmd => cmd.tool)));
}

export function getAllCategories(): string[] {
    return Array.from(new Set(devopsCommands.map(cmd => cmd.category)));
}
