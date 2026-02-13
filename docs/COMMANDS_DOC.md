# 📚 DevOps Commands Master List

A comprehensive collection of realistic working commands for DevOps tools.

---

## 🛠️ Version Control & CI/CD

### Git (25 commands)
1. `git init` - Initialize a new repository
2. `git clone <url>` - Clone a repository
3. `git status` - Show the working tree status
4. `git add .` - Stage all changes
5. `git commit -m "message"` - Commit changes
6. `git push origin main` - Push to remote branch
7. `git pull origin main` - Pull from remote branch
8. `git branch` - List branches
9. `git checkout -b <branch>` - Create and switch branch
10. `git checkout <branch>` - Switch branch
11. `git merge <branch>` - Merge branch into current
12. `git rebase <branch>` - Rebase current branch
13. `git log --oneline --graph` - Show commit history
14. `git diff` - Show changes
15. `git stash` - Stash changes
16. `git stash pop` - Apply stashed changes
17. `git tag v1.0.0` - Create a tag
18. `git remote -v` - Show remotes
19. `git fetch --all` - Fetch from all remotes
20. `git reset --hard HEAD~1` - Hard reset to previous commit
21. `git revert <commit>` - Revert a commit
22. `git cherry-pick <commit>` - Apply a specific commit
23. `git clean -fd` - Remove untracked files
24. `git blame <file>` - Show line-by-line history
25. `git reflog` - Show reference logs

### GitHub CLI (15 commands)
1. `gh auth login` - Authenticate with GitHub
2. `gh repo create` - Create a new repository
3. `gh repo clone <repo>` - Clone a repository
4. `gh repo view --web` - View repo in browser
5. `gh pr create` - Create a pull request
6. `gh pr list` - List pull requests
7. `gh pr checkout <number>` - Checkout a PR
8. `gh pr merge <number>` - Merge a PR
9. `gh issue create` - Create an issue
10. `gh issue list` - List issues
11. `gh release create v1.0` - Create a release
12. `gh workflow run <name>` - Manually trigger workflow
13. `gh run list` - List workflow runs
14. `gh gist create <file>` - Create a gist
15. `gh alias set <name> <cmd>` - Create command alias

### GitLab CLI (15 commands)
1. `glab auth login` - Authenticate with GitLab
2. `glab repo clone <repo>` - Clone repository
3. `glab mr create` - Create merge request
4. `glab mr list` - List merge requests
5. `glab mr merge <id>` - Merge a merge request
6. `glab mr approve <id>` - Approve merge request
7. `glab issue create` - Create an issue
8. `glab issue list` - List issues
9. `glab pipeline list` - List pipelines
10. `glab pipeline run` - Trigger a pipeline
11. `glab pipeline ci view` - View pipeline status
12. `glab release create v1.0` - Create release
13. `glab variable list` - List CI/CD variables
14. `glab ci lint` - Validate .gitlab-ci.yml
15. `glab alias set <name> <cmd>` - Create alias

### Jenkins (10 commands)
1. `java -jar jenkins-cli.jar -s <url> build <job>` - Trigger a build
2. `java -jar jenkins-cli.jar -s <url> console <job>` - Get build console output
3. `java -jar jenkins-cli.jar -s <url> get-job <job>` - Dump job definition XML
4. `java -jar jenkins-cli.jar -s <url> create-job <job>` - Create job from XML
5. `java -jar jenkins-cli.jar -s <url> delete-job <job>` - Delete a job
6. `java -jar jenkins-cli.jar -s <url> list-plugins` - List installed plugins
7. `java -jar jenkins-cli.jar -s <url> install-plugin <name>` - Install a plugin
8. `java -jar jenkins-cli.jar -s <url> safe-restart` - Restart Jenkins safely
9. `java -jar jenkins-cli.jar -s <url> version` - Show Jenkins version
10. `java -jar jenkins-cli.jar -s <url> who-am-i` - specific user info

### GitHub Actions (10 commands - YAML properties)
1. `uses: actions/checkout@v3` - Checkout code
2. `uses: actions/setup-node@v3` - Setup Node.js
3. `run: npm install` - Run command
4. `with: node-version: 18` - Specify parameters
5. `on: push` - Trigger on push
6. `if: github.ref == 'refs/heads/main'` - Conditional execution
7. `needs: build` - Job dependency
8. `env: NODE_ENV: production` - Set environment variables
9. `uses: docker/build-push-action@v4` - Docker build/push
10. `runs-on: ubuntu-latest` - usage runner

---

## 📦 Containerization

### Docker (25 commands)
1. `docker build -t app:latest .` - Build image
2. `docker run -d -p 80:80 nginx` - Run container
3. `docker ps` - List running containers
4. `docker ps -a` - List all containers
5. `docker images` - List images
6. `docker rmi <image>` - Remove image
7. `docker rm <container>` - Remove container
8. `docker stop <container>` - Stop container
9. `docker start <container>` - Start container
10. `docker restart <container>` - Restart container
11. `docker logs -f <container>` - Follow logs
12. `docker exec -it <container> sh` - Shell into container
13. `docker network ls` - List networks
14. `docker network create <name>` - Create network
15. `docker volume ls` - List volumes
16. `docker volume create <name>` - Create volume
17. `docker system prune -a` - Clean up system
18. `docker inspect <container>` - Inspect container
19. `docker stats` - usage stats
20. `docker pull <image>` - Pull image
21. `docker push <image>` - Push image
22. `docker tag <source> <target>` - Tag image
23. `docker login` - Login to registry
24. `docker cp <src> <dest>` - Copy files
25. `docker history <image>` - Show image history

### Podman (20 commands)
1. `podman build -t app .` - Build image
2. `podman run -dt -p 8080:80 nginx` - Run container
3. `podman ps` - List containers
4. `podman images` - List images
5. `podman pod create --name mypod` - Create a pod
6. `podman generate kube mypod > pod.yaml` - Generate K8s YAML
7. `podman play kube pod.yaml` - Deploy K8s YAML locally
8. `podman stop -a` - Stop all
9. `podman rm -a` - Remove all
10. `podman rmi -a` - Remove all images
11. `podman system prune` - Prune system
12. `podman machine init` - Init VM
13. `podman machine start` - Start VM
14. `podman login quay.io` - Login to registry
15. `podman pull docker.io/library/alpine` - Pull image
16. `podman image tree <image>` - View image layers
17. `podman network inspect podman` - Inspect network
18. `podman volume ls` - List volumes
19. `podman inspect <container>` - Inspect
20. `podman top <container>` - Running processes

---

## ☸️ Orchestration

### Kubernetes (kubectl) (30 commands)
1. `kubectl get pods` - List pods
2. `kubectl get nodes` - List nodes
3. `kubectl get services` - List services
4. `kubectl get deployments` - List deployments
5. `kubectl get namespaces` - List namespaces
6. `kubectl describe pod <name>` - Describe pod details
7. `kubectl describe node <name>` - Describe node details
8. `kubectl describe service <name>` - Describe service details
9. `kubectl logs -f <pod>` - Follow pod logs
10. `kubectl exec -it <pod> -- sh` - Shell into pod
11. `kubectl apply -f <file.yaml>` - Apply a config file
12. `kubectl delete -f <file.yaml>` - Delete resources from file
13. `kubectl delete pod <name>` - Delete a pod
14. `kubectl create deployment <name> --image=<img >` - Create deployment
15. `kubectl expose deployment <name> --port=80` - Expose deployment
16. `kubectl scale deployment <name> --replicas=3` - Scale deployment
17. `kubectl rollout status deployment <name>` - Check rollout status
18. `kubectl rollout undo deployment <name>` - Rollback deployment
19. `kubectl port-forward <pod> 8080:80` - Forward port locally
20. `kubectl top pods` - Show pod metrics
21. `kubectl top nodes` - Show node metrics
22. `kubectl cluster-info` - Cluster information
23. `kubectl config view` - View kubeconfig
24. `kubectl label pods <name> env=prod` - Add label
25. `kubectl annotate pods <name> desc=test` - Add annotation
26. `kubectl drain <node>` - Drain node
27. `kubectl cordon <node>` - Mark node unschedulable
28. `kubectl uncordon <node>` - Mark node schedulable
29. `kubectl run <name> --image=nginx` - Run pod
30. `kubectl api-resources` - List API resources

### AWS EKS (10 commands)
1. `aws eks create-cluster --name my-cluster` - Create cluster
2. `aws eks update-kubeconfig --name my-cluster` - Configure kubectl
3. `aws eks describe-cluster --name my-cluster` - Cluster details
4. `aws eks list-clusters` - List clusters
5. `aws eks delete-cluster --name my-cluster` - Delete cluster
6. `aws eks create-nodegroup --cluster-name my-cluster` - Create node group
7. `aws eks list-nodegroups --cluster-name my-cluster` - List node groups
8. `aws eks describe-nodegroup --cluster-name my-cluster` - Node group details
9. `aws eks update-nodegroup-config` - Update config
10. `eksctl create cluster` - Create cluster via eksctl

---

## ☁️ Infrastructure as Code

### Terraform (15 commands)
1. `terraform init` - Initialize directory
2. `terraform plan` - Generate execution plan
3. `terraform apply` - Apply changes
4. `terraform destroy` - Destroy infrastructure
5. `terraform validate` - Validate configuration
6. `terraform fmt` - Format configuration
7. `terraform show` - Show state/plan
8. `terraform output` - Show outputs
9. `terraform state list` - List resources in state
10. `terraform state show <resource>` - Show resource details
11. `terraform state mv <src> <dest>` - Move resource in state
12. `terraform state rm <resource>` - Remove resource from state
13. `terraform import <addr> <id>` - Import existing resource
14. `terraform workspace list` - List workspaces
15. `terraform workspace new <name>` - Create new workspace

### Ansible (15 commands)
1. `ansible all -m ping` - Ping all hosts
2. `ansible-playbook playbook.yml` - Run playbook
3. `ansible-galaxy install <role>` - Install role
4. `ansible-vault create secret.yml` - Create encrypted file
5. `ansible-vault view secret.yml` - View encrypted file
6. `ansible-vault edit secret.yml` - Edit encrypted file
7. `ansible-doc <module>` - Show module documentation
8. `ansible --version` - Show version
9. `ansible-inventory --list` - List inventory
10. `ansible-config view` - View configuration
11. `ansible <group> -m shell -a "uptime"` - Run shell command
12. `ansible <group> -m copy -a "src=x dest=y"` - Copy file
13. `ansible <group> -m apt -a "name=nginx state=present"` - Install package
14. `ansible-pull -U <repo>` - Pull and run
15. `ansible-lint playbook.yml` - Lint playbook

---

## 📡 Cloud Providers

### AWS CLI (30 commands)
1. `aws configure` - Configure CLI
2. `aws s3 ls` - List buckets
3. `aws s3 cp file s3://bucket` - Copy file
4. `aws s3 mb s3://bucket` - Make bucket
5. `aws s3 rb s3://bucket` - Remove bucket
6. `aws s3 sync . s3://bucket` - Sync directory
7. `aws ec2 describe-instances` - List instances
8. `aws ec2 run-instances --image-id ami-x` - Launch instance
9. `aws ec2 stop-instances --instance-ids i-x` - Stop instance
10. `aws ec2 start-instances --instance-ids i-x` - Start instance
11. `aws ec2 terminate-instances --instance-ids i-x` - Terminate instance
12. `aws lambda list-functions` - List functions
13. `aws lambda invoke --function-name f out` - Invoke function
14. `aws iam list-users` - List users
15. `aws iam create-user --user-name user` - Create user
16. `aws rds describe-db-instances` - List DBs
17. `aws ecr get-login-password` - Get login password
18. `aws cloudfront create-invalidation` - Invalidate cache
19. `aws route53 list-hosted-zones` - List zones
20. `aws sns publish --topic-arn arn --message msg` - Send message
21. `aws sqs list-queues` - List queues
22. `aws dynamodb list-tables` - List tables
23. `aws sts get-caller-identity` - Get identity
24. `aws logs tail /aws/lambda/func --follow` - Tail logs
25. `aws cloudwatch list-metrics` - List metrics
26. `aws ssm start-session --target i-x` - SSH via SSM
27. `aws elbv2 describe-load-balancers` - List LBs
28. `aws autoscaling describe-auto-scaling-groups` - List ASGs
29. `aws eks update-kubeconfig` - Config kubectl
30. `aws organizations list-accounts` - List accounts

---

## 🖥️ Operating Systems & Scripting

### Bash (30 commands)
1. `ls -la` - List all files detailed
2. `cd <dir>` - Change directory
3. `pwd` - Print working directory
4. `mkdir -p <path>` - Make directory
5. `rm -rf <path>` - Remove recursively
6. `cp -r <src> <dest>` - Copy recursively
7. `mv <src> <dest>` - Move/Rename
8. `touch <file>` - Create file
9. `cat <file>` - Display file content
10. `grep -r "text" .` - Search text
11. `find . -name "*.txt"` - Find files
12. `chmod +x script.sh` - Make executable
13. `chown user:group file` - Change owner
14. `ps aux` - List processes
15. `top` - Monitor processes
16. `kill <pid>` - Kill process
17. `df -h` - Disk usage
18. `du -sh <dir>` - Directory size
19. `tar -czvf arc.tar.gz <dir>` - Compress
20. `tar -xzvf arc.tar.gz` - Extract
21. `ssh user@host` - SSH connect
22. `scp file user@host:/path` - Secure copy
23. `curl -O <url>` - Download file
24. `wget <url>` - Download file
25. `echo "text" > file` - Write to file
26. `head -n 5 file` - Show first 5 lines
27. `tail -f log` - Follow log
28. `history` - Show command history
29. `systemctl status service` - Service status
30. `journalctl -u service -f` - Follow service logs

### PowerShell (20 commands)
1. `Get-ChildItem` (ls) - List files
2. `Set-Location <path>` (cd) - Change dir
3. `New-Item -ItemType Directory <name>` (mkdir) - Make dir
4. `Remove-Item <path> -Recurse` (rm) - Remove
5. `Copy-Item <src> <dest>` (cp) - Copy
6. `Move-Item <src> <dest>` (mv) - Move
7. `Get-Content <file>` (cat) - Read file
8. `Set-Content <file> "text"` - Write file
9. `Get-Process` (ps) - List processes
10. `Stop-Process -Id <pid>` (kill) - Kill process
11. `Get-Service` - List services
12. `Start-Service <name>` - Start service
13. `Stop-Service <name>` - Stop service
14. `Get-Command <cmd>` - Find command
15. `Get-Help <cmd>` - Get help
16. `Invoke-WebRequest -Uri <url>` (curl) - Request
17. `Select-String -Pattern "text" <file>` (grep) - Search
18. `Test-Connection <host>` (ping) - Ping
19. `Get-History` - Command history
20. `Clear-Host` (clear) - Clear screen

---

## 📊 Monitoring & Logging

### Prometheus & Grafana (15 commands - PromQL/CLI)
1. `promtool check config prometheus.yml` - Check config
2. `promtool query instant http://localhost:9090 up` - Query
3. `up` - Check instance status
4. `rate(http_requests_total[5m])` - Request rate
5. `histogram_quantile(0.95, sum(rate(bucket[5m]))` - 95th percentile
6. `node_memory_MemAvailable_bytes` - Available memory
7. `node_cpu_seconds_total` - CPU usage
8. `container_memory_usage_bytes` - Container memory
9. `kube_pod_status_phase` - Pod status
10. `alertmanager_notifications_total` - Alert count
11. `grafana-cli plugins list-remote` - List plugins
12. `grafana-cli plugins install <plugin>` - Install plugin
13. `grafana-cli admin reset-admin-password` - Reset password
14. `sum without(instance)(rate(errors[5m]))` - Error rate
15. `changes(process_start_time_seconds[1h])` - Restarts

