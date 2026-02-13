#!/usr/bin/env python3
"""
Script to generate expanded DevOps commands for the typing practice app.
This adds comprehensive command sets for all major DevOps tools.
"""

commands = []

# Kubernetes - Expand to 25+ commands
k8s_commands = [
    ('kubectl get pods -n production', 'easy', 'List all pods in production namespace'),
    ('kubectl describe deployment nginx-deployment', 'medium', 'Show details of nginx deployment'),
    ('kubectl apply -f deployment.yaml', 'easy', 'Apply deployment configuration'),
    ('kubectl logs -f pod-name --tail=100', 'medium', 'Follow logs from a pod'),
    ('kubectl exec -it pod-name -- /bin/bash', 'medium', 'Execute bash in a pod'),
    ('kubectl scale deployment nginx --replicas=5', 'medium', 'Scale deployment to 5 replicas'),
    ('kubectl rollout status deployment/nginx', 'medium', 'Check rollout status'),
    ('kubectl get nodes -o wide', 'easy', 'List all nodes with details'),
    ('kubectl get services --all-namespaces', 'easy', 'List all services across namespaces'),
    ('kubectl create namespace development', 'easy', 'Create a new namespace'),
    ('kubectl delete pod pod-name -n default', 'medium', 'Delete a specific pod'),
    ('kubectl port-forward pod-name 8080:80', 'medium', 'Forward port from pod to local'),
    ('kubectl get configmap -n kube-system', 'easy', 'List configmaps in kube-system'),
    ('kubectl create secret generic my-secret --from-literal=password=secret123', 'hard', 'Create a secret from literal'),
    ('kubectl rollout restart deployment/nginx', 'medium', 'Restart a deployment'),
    ('kubectl top nodes', 'easy', 'Show node resource usage'),
    ('kubectl top pods -n production', 'easy', 'Show pod resource usage'),
    ('kubectl get events --sort-by=.metadata.creationTimestamp', 'medium', 'Get events sorted by time'),
    ('kubectl label pods pod-name env=production', 'medium', 'Add label to pod'),
    ('kubectl annotate pods pod-name description="web server"', 'medium', 'Add annotation to pod'),
    ('kubectl get ingress --all-namespaces', 'easy', 'List all ingress resources'),
    ('kubectl drain node-name --ignore-daemonsets', 'hard', 'Drain a node for maintenance'),
    ('kubectl cordon node-name', 'medium', 'Mark node as unschedulable'),
    ('kubectl uncordon node-name', 'medium', 'Mark node as schedulable'),
    ('kubectl rollout undo deployment/nginx', 'medium', 'Rollback deployment to previous version'),
]

# Docker - Expand to 25+ commands  
docker_commands = [
    ('docker build -t myapp:latest .', 'easy', 'Build Docker image'),
    ('docker run -d -p 8080:80 nginx', 'easy', 'Run nginx container'),
    ('docker ps -a', 'easy', 'List all containers'),
    ('docker exec -it container_name bash', 'medium', 'Execute bash in container'),
    ('docker-compose up -d', 'easy', 'Start services with docker-compose'),
    ('docker logs -f --tail 100 container_name', 'medium', 'Follow container logs'),
    ('docker system prune -a --volumes', 'hard', 'Clean up Docker system'),
    ('docker network create my-network', 'medium', 'Create Docker network'),
    ('docker stop $(docker ps -aq)', 'medium', 'Stop all running containers'),
    ('docker rm $(docker ps -aq)', 'medium', 'Remove all containers'),
    ('docker rmi $(docker images -q)', 'medium', 'Remove all images'),
    ('docker volume ls', 'easy', 'List all volumes'),
    ('docker volume prune', 'medium', 'Remove unused volumes'),
    ('docker inspect container_name', 'medium', 'Inspect container details'),
    ('docker stats', 'easy', 'Show container resource usage'),
    ('docker pull nginx:latest', 'easy', 'Pull image from registry'),
    ('docker push myrepo/myapp:v1.0', 'medium', 'Push image to registry'),
    ('docker tag myapp:latest myrepo/myapp:v1.0', 'medium', 'Tag an image'),
    ('docker network inspect bridge', 'medium', 'Inspect network details'),
    ('docker-compose down -v', 'medium', 'Stop and remove volumes'),
    ('docker build --no-cache -t myapp:latest .', 'medium', 'Build without cache'),
    ('docker run -it --rm ubuntu bash', 'medium', 'Run interactive container'),
    ('docker cp container_name:/path/file.txt .', 'hard', 'Copy file from container'),
    ('docker commit container_name myimage:v1', 'hard', 'Create image from container'),
    ('docker save -o myimage.tar myimage:latest', 'hard', 'Save image to tar file'),
]

# Git - Expand to 30+ commands
git_commands = [
    ('git clone https://github.com/user/repo.git', 'easy', 'Clone repository'),
    ('git add .', 'easy', 'Stage all changes'),
    ('git commit -m "feat: add new feature"', 'easy', 'Commit with message'),
    ('git push origin main', 'easy', 'Push to main branch'),
    ('git pull origin main', 'easy', 'Pull from main branch'),
    ('git status', 'easy', 'Check repository status'),
    ('git checkout -b feature/new-feature', 'medium', 'Create and switch to new branch'),
    ('git merge feature-branch', 'medium', 'Merge feature branch'),
    ('git rebase -i HEAD~3', 'hard', 'Interactive rebase last 3 commits'),
    ('git stash save "work in progress"', 'medium', 'Stash changes with message'),
    ('git stash pop', 'medium', 'Apply and remove stash'),
    ('git log --oneline --graph --all', 'medium', 'Show commit graph'),
    ('git cherry-pick abc123', 'hard', 'Cherry-pick a commit'),
    ('git reset --hard HEAD~1', 'hard', 'Reset to previous commit'),
    ('git revert abc123', 'medium', 'Revert a commit'),
    ('git branch -d feature-branch', 'medium', 'Delete local branch'),
    ('git push origin --delete feature-branch', 'medium', 'Delete remote branch'),
    ('git fetch --all --prune', 'medium', 'Fetch all and prune'),
    ('git diff HEAD~1', 'easy', 'Show diff with previous commit'),
    ('git show abc123', 'easy', 'Show commit details'),
    ('git tag v1.0.0', 'easy', 'Create a tag'),
    ('git push --tags', 'medium', 'Push all tags'),
    ('git remote add upstream https://github.com/original/repo.git', 'medium', 'Add upstream remote'),
    ('git clean -fd', 'hard', 'Remove untracked files'),
    ('git reflog', 'medium', 'Show reference logs'),
    ('git bisect start', 'hard', 'Start binary search for bug'),
    ('git blame file.txt', 'medium', 'Show who changed each line'),
    ('git config --global user.name "Name"', 'easy', 'Set global username'),
    ('git submodule update --init --recursive', 'hard', 'Initialize submodules'),
    ('git archive --format=zip HEAD > archive.zip', 'hard', 'Create archive of HEAD'),
]

print(f"Generated {len(k8s_commands)} Kubernetes commands")
print(f"Generated {len(docker_commands)} Docker commands")
print(f"Generated {len(git_commands)} Git commands")
print(f"Total new commands: {len(k8s_commands) + len(docker_commands) + len(git_commands)}")
