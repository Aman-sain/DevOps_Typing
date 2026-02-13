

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
    // --- Version Control ---

    // Git (25 commands)
    { id: 'git-1', command: 'git init', tool: 'Git', category: 'Version Control', difficulty: 'easy', description: 'Initialize a new repository', example: 'git init' },
    { id: 'git-2', command: 'git clone https://github.com/user/repo.git', tool: 'Git', category: 'Version Control', difficulty: 'easy', description: 'Clone a repository', example: 'git clone https://github.com/user/repo.git' },
    { id: 'git-3', command: 'git status', tool: 'Git', category: 'Version Control', difficulty: 'easy', description: 'Show the working tree status', example: 'git status' },
    { id: 'git-4', command: 'git add .', tool: 'Git', category: 'Version Control', difficulty: 'easy', description: 'Stage all changes', example: 'git add .' },
    { id: 'git-5', command: 'git commit -m "feat: new feature"', tool: 'Git', category: 'Version Control', difficulty: 'easy', description: 'Commit changes with message', example: 'git commit -m "feat: new feature"' },
    { id: 'git-6', command: 'git push origin main', tool: 'Git', category: 'Version Control', difficulty: 'easy', description: 'Push to remote branch', example: 'git push origin main' },
    { id: 'git-7', command: 'git pull origin main', tool: 'Git', category: 'Version Control', difficulty: 'easy', description: 'Pull from remote branch', example: 'git pull origin main' },
    { id: 'git-8', command: 'git branch', tool: 'Git', category: 'Version Control', difficulty: 'easy', description: 'List branches', example: 'git branch' },
    { id: 'git-9', command: 'git checkout -b feature-branch', tool: 'Git', category: 'Version Control', difficulty: 'medium', description: 'Create and switch to new branch', example: 'git checkout -b feature-branch' },
    { id: 'git-10', command: 'git checkout main', tool: 'Git', category: 'Version Control', difficulty: 'easy', description: 'Switch branch', example: 'git checkout main' },
    { id: 'git-11', command: 'git merge feature-branch', tool: 'Git', category: 'Version Control', difficulty: 'medium', description: 'Merge branch into current', example: 'git merge feature-branch' },
    { id: 'git-12', command: 'git rebase main', tool: 'Git', category: 'Version Control', difficulty: 'hard', description: 'Rebase current branch onto main', example: 'git rebase main' },
    { id: 'git-13', command: 'git log --oneline --graph', tool: 'Git', category: 'Version Control', difficulty: 'medium', description: 'Show commit history graph', example: 'git log --oneline --graph' },
    { id: 'git-14', command: 'git diff', tool: 'Git', category: 'Version Control', difficulty: 'easy', description: 'Show changes', example: 'git diff' },
    { id: 'git-15', command: 'git stash', tool: 'Git', category: 'Version Control', difficulty: 'medium', description: 'Stash changes', example: 'git stash' },
    { id: 'git-16', command: 'git stash pop', tool: 'Git', category: 'Version Control', difficulty: 'medium', description: 'Apply stashed changes', example: 'git stash pop' },
    { id: 'git-17', command: 'git tag v1.0.0', tool: 'Git', category: 'Version Control', difficulty: 'medium', description: 'Create a tag', example: 'git tag v1.0.0' },
    { id: 'git-18', command: 'git remote -v', tool: 'Git', category: 'Version Control', difficulty: 'easy', description: 'Show remotes', example: 'git remote -v' },
    { id: 'git-19', command: 'git fetch --all', tool: 'Git', category: 'Version Control', difficulty: 'medium', description: 'Fetch from all remotes', example: 'git fetch --all' },
    { id: 'git-20', command: 'git reset --hard HEAD~1', tool: 'Git', category: 'Version Control', difficulty: 'hard', description: 'Hard reset to previous commit', example: 'git reset --hard HEAD~1' },
    { id: 'git-21', command: 'git revert HEAD', tool: 'Git', category: 'Version Control', difficulty: 'medium', description: 'Revert the last commit', example: 'git revert HEAD' },
    { id: 'git-22', command: 'git cherry-pick abc1234', tool: 'Git', category: 'Version Control', difficulty: 'hard', description: 'Apply a specific commit', example: 'git cherry-pick abc1234' },
    { id: 'git-23', command: 'git clean -fd', tool: 'Git', category: 'Version Control', difficulty: 'hard', description: 'Remove untracked files', example: 'git clean -fd' },
    { id: 'git-24', command: 'git blame file.txt', tool: 'Git', category: 'Version Control', difficulty: 'medium', description: 'Show line-by-line history', example: 'git blame file.txt' },
    { id: 'git-25', command: 'git reflog', tool: 'Git', category: 'Version Control', difficulty: 'hard', description: 'Show reference logs', example: 'git reflog' },

    // GitHub CLI (15 commands)
    { id: 'gh-1', command: 'gh auth login', tool: 'GitHub CLI', category: 'Version Control', difficulty: 'easy', description: 'Authenticate with GitHub', example: 'gh auth login' },
    { id: 'gh-2', command: 'gh repo create my-project --public', tool: 'GitHub CLI', category: 'Version Control', difficulty: 'medium', description: 'Create a new repository', example: 'gh repo create my-project --public' },
    { id: 'gh-3', command: 'gh repo clone user/repo', tool: 'GitHub CLI', category: 'Version Control', difficulty: 'easy', description: 'Clone a repository', example: 'gh repo clone user/repo' },
    { id: 'gh-4', command: 'gh repo view --web', tool: 'GitHub CLI', category: 'Version Control', difficulty: 'easy', description: 'View repo in browser', example: 'gh repo view --web' },
    { id: 'gh-5', command: 'gh pr create --title "Fix bug" --body "Fixes #123"', tool: 'GitHub CLI', category: 'Version Control', difficulty: 'medium', description: 'Create a pull request', example: 'gh pr create --title "Fix bug"' },
    { id: 'gh-6', command: 'gh pr list', tool: 'GitHub CLI', category: 'Version Control', difficulty: 'easy', description: 'List pull requests', example: 'gh pr list' },
    { id: 'gh-7', command: 'gh pr checkout 123', tool: 'GitHub CLI', category: 'Version Control', difficulty: 'medium', description: 'Checkout a PR', example: 'gh pr checkout 123' },
    { id: 'gh-8', command: 'gh pr merge 123 --auto --squash', tool: 'GitHub CLI', category: 'Version Control', difficulty: 'medium', description: 'Merge a PR', example: 'gh pr merge 123 --auto --squash' },
    { id: 'gh-9', command: 'gh issue create --title "Bug" --body "Description"', tool: 'GitHub CLI', category: 'Version Control', difficulty: 'medium', description: 'Create an issue', example: 'gh issue create --title "Bug"' },
    { id: 'gh-10', command: 'gh issue list', tool: 'GitHub CLI', category: 'Version Control', difficulty: 'easy', description: 'List issues', example: 'gh issue list' },
    { id: 'gh-11', command: 'gh release create v1.0.0 --notes "Release v1.0.0"', tool: 'GitHub CLI', category: 'Version Control', difficulty: 'medium', description: 'Create a release', example: 'gh release create v1.0.0' },
    { id: 'gh-12', command: 'gh workflow run deploy.yml', tool: 'GitHub CLI', category: 'CI/CD', difficulty: 'medium', description: 'Manually trigger workflow', example: 'gh workflow run deploy.yml' },
    { id: 'gh-13', command: 'gh run list', tool: 'GitHub CLI', category: 'CI/CD', difficulty: 'easy', description: 'List workflow runs', example: 'gh run list' },
    { id: 'gh-14', command: 'gh gist create file.txt', tool: 'GitHub CLI', category: 'Version Control', difficulty: 'easy', description: 'Create a gist', example: 'gh gist create file.txt' },
    { id: 'gh-15', command: 'gh alias set co "pr checkout"', tool: 'GitHub CLI', category: 'Version Control', difficulty: 'medium', description: 'Create command alias', example: 'gh alias set co "pr checkout"' },

    // GitLab CLI (10 commands)
    { id: 'glab-1', command: 'glab auth login', tool: 'GitLab CLI', category: 'Version Control', difficulty: 'easy', description: 'Authenticate with GitLab', example: 'glab auth login' },
    { id: 'glab-2', command: 'glab repo clone user/repo', tool: 'GitLab CLI', category: 'Version Control', difficulty: 'easy', description: 'Clone repository', example: 'glab repo clone user/repo' },
    { id: 'glab-3', command: 'glab mr create --title "Feature" --description "Details"', tool: 'GitLab CLI', category: 'Version Control', difficulty: 'medium', description: 'Create merge request', example: 'glab mr create --title "Feature"' },
    { id: 'glab-4', command: 'glab mr list', tool: 'GitLab CLI', category: 'Version Control', difficulty: 'easy', description: 'List merge requests', example: 'glab mr list' },
    { id: 'glab-5', command: 'glab mr merge 123', tool: 'GitLab CLI', category: 'Version Control', difficulty: 'medium', description: 'Merge a merge request', example: 'glab mr merge 123' },
    { id: 'glab-6', command: 'glab mr approve 123', tool: 'GitLab CLI', category: 'Version Control', difficulty: 'medium', description: 'Approve merge request', example: 'glab mr approve 123' },
    { id: 'glab-7', command: 'glab issue create --title "Bug"', tool: 'GitLab CLI', category: 'Version Control', difficulty: 'medium', description: 'Create an issue', example: 'glab issue create --title "Bug"' },
    { id: 'glab-8', command: 'glab pipeline list', tool: 'GitLab CLI', category: 'CI/CD', difficulty: 'easy', description: 'List pipelines', example: 'glab pipeline list' },
    { id: 'glab-9', command: 'glab pipeline run', tool: 'GitLab CLI', category: 'CI/CD', difficulty: 'medium', description: 'Trigger a pipeline', example: 'glab pipeline run' },
    { id: 'glab-10', command: 'glab pipeline ci view', tool: 'GitLab CLI', category: 'CI/CD', difficulty: 'easy', description: 'View pipeline status', example: 'glab pipeline ci view' },

    // Jenkins (10 commands)
    { id: 'jenkins-1', command: 'java -jar jenkins-cli.jar -s http://jenkins:8080 build job-name', tool: 'Jenkins', category: 'CI/CD', difficulty: 'medium', description: 'Trigger a build', example: 'java -jar jenkins-cli.jar -s URL build job-name' },
    { id: 'jenkins-2', command: 'java -jar jenkins-cli.jar -s http://jenkins:8080 console job-name', tool: 'Jenkins', category: 'CI/CD', difficulty: 'medium', description: 'Get build console output', example: 'java -jar jenkins-cli.jar -s URL console job-name' },
    { id: 'jenkins-3', command: 'java -jar jenkins-cli.jar -s http://jenkins:8080 get-job job-name', tool: 'Jenkins', category: 'CI/CD', difficulty: 'medium', description: 'Dump job definition XML', example: 'java -jar jenkins-cli.jar -s URL get-job job-name' },
    { id: 'jenkins-4', command: 'java -jar jenkins-cli.jar -s http://jenkins:8080 create-job job-name < job.xml', tool: 'Jenkins', category: 'CI/CD', difficulty: 'hard', description: 'Create job from XML', example: 'java -jar jenkins-cli.jar -s URL create-job job-name' },
    { id: 'jenkins-5', command: 'java -jar jenkins-cli.jar -s http://jenkins:8080 delete-job job-name', tool: 'Jenkins', category: 'CI/CD', difficulty: 'hard', description: 'Delete a job', example: 'java -jar jenkins-cli.jar -s URL delete-job job-name' },
    { id: 'jenkins-6', command: 'java -jar jenkins-cli.jar -s http://jenkins:8080 list-plugins', tool: 'Jenkins', category: 'CI/CD', difficulty: 'easy', description: 'List installed plugins', example: 'java -jar jenkins-cli.jar -s URL list-plugins' },
    { id: 'jenkins-7', command: 'java -jar jenkins-cli.jar -s http://jenkins:8080 install-plugin git', tool: 'Jenkins', category: 'CI/CD', difficulty: 'medium', description: 'Install a plugin', example: 'java -jar jenkins-cli.jar -s URL install-plugin git' },
    { id: 'jenkins-8', command: 'java -jar jenkins-cli.jar -s http://jenkins:8080 safe-restart', tool: 'Jenkins', category: 'CI/CD', difficulty: 'hard', description: 'Restart Jenkins safely', example: 'java -jar jenkins-cli.jar -s URL safe-restart' },
    { id: 'jenkins-9', command: 'java -jar jenkins-cli.jar -s http://jenkins:8080 version', tool: 'Jenkins', category: 'CI/CD', difficulty: 'easy', description: 'Show Jenkins version', example: 'java -jar jenkins-cli.jar -s URL version' },
    { id: 'jenkins-10', command: 'java -jar jenkins-cli.jar -s http://jenkins:8080 who-am-i', tool: 'Jenkins', category: 'CI/CD', difficulty: 'easy', description: 'Show current user', example: 'java -jar jenkins-cli.jar -s URL who-am-i' },

    // --- Containerization ---

    // Docker (25 commands)
    { id: 'docker-1', command: 'docker build -t app:latest .', tool: 'Docker', category: 'Containerization', difficulty: 'easy', description: 'Build Docker image', example: 'docker build -t app:v1 .' },
    { id: 'docker-2', command: 'docker run -d -p 80:80 nginx', tool: 'Docker', category: 'Containerization', difficulty: 'easy', description: 'Run container in background', example: 'docker run -d -p 8080:80 nginx' },
    { id: 'docker-3', command: 'docker ps', tool: 'Docker', category: 'Containerization', difficulty: 'easy', description: 'List running containers', example: 'docker ps' },
    { id: 'docker-4', command: 'docker ps -a', tool: 'Docker', category: 'Containerization', difficulty: 'easy', description: 'List all containers', example: 'docker ps -a' },
    { id: 'docker-5', command: 'docker images', tool: 'Docker', category: 'Containerization', difficulty: 'easy', description: 'List images', example: 'docker images' },
    { id: 'docker-6', command: 'docker rmi nginx:latest', tool: 'Docker', category: 'Containerization', difficulty: 'medium', description: 'Remove an image', example: 'docker rmi nginx:latest' },
    { id: 'docker-7', command: 'docker rm container_id', tool: 'Docker', category: 'Containerization', difficulty: 'medium', description: 'Remove a container', example: 'docker rm container_id' },
    { id: 'docker-8', command: 'docker stop container_id', tool: 'Docker', category: 'Containerization', difficulty: 'easy', description: 'Stop a running container', example: 'docker stop container_id' },
    { id: 'docker-9', command: 'docker start container_id', tool: 'Docker', category: 'Containerization', difficulty: 'easy', description: 'Start a stopped container', example: 'docker start container_id' },
    { id: 'docker-10', command: 'docker restart container_id', tool: 'Docker', category: 'Containerization', difficulty: 'easy', description: 'Restart a container', example: 'docker restart container_id' },
    { id: 'docker-11', command: 'docker logs -f container_id', tool: 'Docker', category: 'Containerization', difficulty: 'medium', description: 'Follow container logs', example: 'docker logs -f container_id' },
    { id: 'docker-12', command: 'docker exec -it container_id sh', tool: 'Docker', category: 'Containerization', difficulty: 'medium', description: 'Shell into running container', example: 'docker exec -it container_id /bin/bash' },
    { id: 'docker-13', command: 'docker network ls', tool: 'Docker', category: 'Containerization', difficulty: 'easy', description: 'List networks', example: 'docker network ls' },
    { id: 'docker-14', command: 'docker network create my-net', tool: 'Docker', category: 'Containerization', difficulty: 'medium', description: 'Create a network', example: 'docker network create my-net' },
    { id: 'docker-15', command: 'docker volume ls', tool: 'Docker', category: 'Containerization', difficulty: 'easy', description: 'List volumes', example: 'docker volume ls' },
    { id: 'docker-16', command: 'docker volume create my-vol', tool: 'Docker', category: 'Containerization', difficulty: 'medium', description: 'Create a volume', example: 'docker volume create my-vol' },
    { id: 'docker-17', command: 'docker system prune -a', tool: 'Docker', category: 'Containerization', difficulty: 'hard', description: 'Clean up unused data', example: 'docker system prune -a' },
    { id: 'docker-18', command: 'docker inspect container_id', tool: 'Docker', category: 'Containerization', difficulty: 'medium', description: 'Inspect container details', example: 'docker inspect container_id' },
    { id: 'docker-19', command: 'docker stats', tool: 'Docker', category: 'Containerization', difficulty: 'easy', description: 'Show container resource usage', example: 'docker stats' },
    { id: 'docker-20', command: 'docker pull nginx:latest', tool: 'Docker', category: 'Containerization', difficulty: 'easy', description: 'Pull image from registry', example: 'docker pull nginx:latest' },
    { id: 'docker-21', command: 'docker push user/app:v1', tool: 'Docker', category: 'Containerization', difficulty: 'medium', description: 'Push image to registry', example: 'docker push user/app:v1' },
    { id: 'docker-22', command: 'docker tag app:latest user/app:v1', tool: 'Docker', category: 'Containerization', difficulty: 'medium', description: 'Tag an image', example: 'docker tag app:latest user/app:v1' },
    { id: 'docker-23', command: 'docker login', tool: 'Docker', category: 'Containerization', difficulty: 'easy', description: 'Login to registry', example: 'docker login' },
    { id: 'docker-24', command: 'docker cp file.txt container_id:/app', tool: 'Docker', category: 'Containerization', difficulty: 'hard', description: 'Copy file to container', example: 'docker cp file.txt container_id:/app' },
    { id: 'docker-25', command: 'docker history nginx:latest', tool: 'Docker', category: 'Containerization', difficulty: 'medium', description: 'Show image history', example: 'docker history nginx:latest' },

    // Podman (20 commands)
    { id: 'podman-1', command: 'podman build -t app .', tool: 'Podman', category: 'Containerization', difficulty: 'easy', description: 'Build image', example: 'podman build -t app .' },
    { id: 'podman-2', command: 'podman run -dt -p 8080:80 nginx', tool: 'Podman', category: 'Containerization', difficulty: 'easy', description: 'Run container', example: 'podman run -dt -p 8080:80 nginx' },
    { id: 'podman-3', command: 'podman ps', tool: 'Podman', category: 'Containerization', difficulty: 'easy', description: 'List containers', example: 'podman ps' },
    { id: 'podman-4', command: 'podman images', tool: 'Podman', category: 'Containerization', difficulty: 'easy', description: 'List images', example: 'podman images' },
    { id: 'podman-5', command: 'podman pod create --name mypod', tool: 'Podman', category: 'Containerization', difficulty: 'medium', description: 'Create a pod', example: 'podman pod create --name mypod' },
    { id: 'podman-6', command: 'podman generate kube mypod > pod.yaml', tool: 'Podman', category: 'Containerization', difficulty: 'hard', description: 'Generate K8s YAML', example: 'podman generate kube mypod > pod.yaml' },
    { id: 'podman-7', command: 'podman play kube pod.yaml', tool: 'Podman', category: 'Containerization', difficulty: 'hard', description: 'Deploy K8s YAML locally', example: 'podman play kube pod.yaml' },
    { id: 'podman-8', command: 'podman stop -a', tool: 'Podman', category: 'Containerization', difficulty: 'medium', description: 'Stop all containers', example: 'podman stop -a' },
    { id: 'podman-9', command: 'podman rm -a', tool: 'Podman', category: 'Containerization', difficulty: 'medium', description: 'Remove all containers', example: 'podman rm -a' },
    { id: 'podman-10', command: 'podman rmi -a', tool: 'Podman', category: 'Containerization', difficulty: 'medium', description: 'Remove all images', example: 'podman rmi -a' },
    { id: 'podman-11', command: 'podman system prune', tool: 'Podman', category: 'Containerization', difficulty: 'hard', description: 'Prune system', example: 'podman system prune' },
    { id: 'podman-12', command: 'podman machine init', tool: 'Podman', category: 'Containerization', difficulty: 'medium', description: 'Init Podman machine', example: 'podman machine init' },
    { id: 'podman-13', command: 'podman machine start', tool: 'Podman', category: 'Containerization', difficulty: 'medium', description: 'Start Podman machine', example: 'podman machine start' },
    { id: 'podman-14', command: 'podman login quay.io', tool: 'Podman', category: 'Containerization', difficulty: 'easy', description: 'Login to registry', example: 'podman login quay.io' },
    { id: 'podman-15', command: 'podman pull docker.io/library/alpine', tool: 'Podman', category: 'Containerization', difficulty: 'easy', description: 'Pull image', example: 'podman pull alpine' },
    { id: 'podman-16', command: 'podman image tree nginx', tool: 'Podman', category: 'Containerization', difficulty: 'medium', description: 'View image layers', example: 'podman image tree nginx' },
    { id: 'podman-17', command: 'podman network inspect podman', tool: 'Podman', category: 'Containerization', difficulty: 'medium', description: 'Inspect network', example: 'podman network inspect podman' },
    { id: 'podman-18', command: 'podman volume ls', tool: 'Podman', category: 'Containerization', difficulty: 'easy', description: 'List volumes', example: 'podman volume ls' },
    { id: 'podman-19', command: 'podman inspect container_id', tool: 'Podman', category: 'Containerization', difficulty: 'medium', description: 'Inspect container', example: 'podman inspect container_id' },
    { id: 'podman-20', command: 'podman top container_id', tool: 'Podman', category: 'Containerization', difficulty: 'easy', description: 'Show running processes', example: 'podman top container_id' },

    // --- Orchestration ---

    // Kubernetes (30 commands)
    { id: 'k8s-1', command: 'kubectl get pods', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'easy', description: 'List pods', example: 'kubectl get pods' },
    { id: 'k8s-2', command: 'kubectl get nodes', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'easy', description: 'List nodes', example: 'kubectl get nodes' },
    { id: 'k8s-3', command: 'kubectl get services', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'easy', description: 'List services', example: 'kubectl get services' },
    { id: 'k8s-4', command: 'kubectl get deployments', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'easy', description: 'List deployments', example: 'kubectl get deployments' },
    { id: 'k8s-5', command: 'kubectl get namespaces', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'easy', description: 'List namespaces', example: 'kubectl get namespaces' },
    { id: 'k8s-6', command: 'kubectl describe pod pod-name', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'medium', description: 'Describe pod details', example: 'kubectl describe pod nginx' },
    { id: 'k8s-7', command: 'kubectl describe node node-name', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'medium', description: 'Describe node details', example: 'kubectl describe node worker-1' },
    { id: 'k8s-8', command: 'kubectl describe service svc-name', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'medium', description: 'Describe service details', example: 'kubectl describe service web-svc' },
    { id: 'k8s-9', command: 'kubectl logs -f pod-name', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'medium', description: 'Follow pod logs', example: 'kubectl logs -f nginx' },
    { id: 'k8s-10', command: 'kubectl exec -it pod-name -- sh', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'medium', description: 'Shell into pod', example: 'kubectl exec -it nginx -- sh' },
    { id: 'k8s-11', command: 'kubectl apply -f config.yaml', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'easy', description: 'Apply a config file', example: 'kubectl apply -f deployment.yaml' },
    { id: 'k8s-12', command: 'kubectl delete -f config.yaml', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'medium', description: 'Delete resources from file', example: 'kubectl delete -f deployment.yaml' },
    { id: 'k8s-13', command: 'kubectl delete pod pod-name', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'medium', description: 'Delete a pod', example: 'kubectl delete pod nginx' },
    { id: 'k8s-14', command: 'kubectl create deployment my-dep --image=nginx', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'medium', description: 'Create deployment', example: 'kubectl create deployment web --image=nginx' },
    { id: 'k8s-15', command: 'kubectl expose deployment my-dep --port=80', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'medium', description: 'Expose deployment', example: 'kubectl expose deployment web --port=80' },
    { id: 'k8s-16', command: 'kubectl scale deployment my-dep --replicas=3', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'medium', description: 'Scale deployment', example: 'kubectl scale deployment web --replicas=3' },
    { id: 'k8s-17', command: 'kubectl rollout status deployment/my-dep', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'medium', description: 'Check rollout status', example: 'kubectl rollout status deployment/web' },
    { id: 'k8s-18', command: 'kubectl rollout undo deployment/my-dep', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'medium', description: 'Rollback deployment', example: 'kubectl rollout undo deployment/web' },
    { id: 'k8s-19', command: 'kubectl port-forward pod-name 8080:80', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'medium', description: 'Forward port locally', example: 'kubectl port-forward nginx 8080:80' },
    { id: 'k8s-20', command: 'kubectl top pods', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'easy', description: 'Show pod metrics', example: 'kubectl top pods' },
    { id: 'k8s-21', command: 'kubectl top nodes', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'easy', description: 'Show node metrics', example: 'kubectl top nodes' },
    { id: 'k8s-22', command: 'kubectl cluster-info', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'easy', description: 'Cluster information', example: 'kubectl cluster-info' },
    { id: 'k8s-23', command: 'kubectl config view', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'easy', description: 'View kubeconfig', example: 'kubectl config view' },
    { id: 'k8s-24', command: 'kubectl label pods pod-name env=prod', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'medium', description: 'Add label', example: 'kubectl label pods nginx env=prod' },
    { id: 'k8s-25', command: 'kubectl annotate pods pod-name desc=test', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'medium', description: 'Add annotation', example: 'kubectl annotate pods nginx desc=test' },
    { id: 'k8s-26', command: 'kubectl drain node-name', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'hard', description: 'Drain node', example: 'kubectl drain worker-1' },
    { id: 'k8s-27', command: 'kubectl cordon node-name', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'medium', description: 'Mark node unschedulable', example: 'kubectl cordon worker-1' },
    { id: 'k8s-28', command: 'kubectl uncordon node-name', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'medium', description: 'Mark node schedulable', example: 'kubectl uncordon worker-1' },
    { id: 'k8s-29', command: 'kubectl run my-pod --image=nginx', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'easy', description: 'Run pod', example: 'kubectl run nginx-pod --image=nginx' },
    { id: 'k8s-30', command: 'kubectl api-resources', tool: 'Kubernetes', category: 'Orchestration', difficulty: 'hard', description: 'List API resources', example: 'kubectl api-resources' },

    // AWS EKS (10 commands)
    { id: 'eks-1', command: 'aws eks create-cluster --name my-cluster', tool: 'AWS EKS', category: 'Orchestration', difficulty: 'hard', description: 'Create cluster', example: 'aws eks create-cluster --name dev-cluster' },
    { id: 'eks-2', command: 'aws eks update-kubeconfig --name my-cluster', tool: 'AWS EKS', category: 'Orchestration', difficulty: 'easy', description: 'Configure kubectl', example: 'aws eks update-kubeconfig --name dev-cluster' },
    { id: 'eks-3', command: 'aws eks describe-cluster --name my-cluster', tool: 'AWS EKS', category: 'Orchestration', difficulty: 'medium', description: 'Cluster details', example: 'aws eks describe-cluster --name dev-cluster' },
    { id: 'eks-4', command: 'aws eks list-clusters', tool: 'AWS EKS', category: 'Orchestration', difficulty: 'easy', description: 'List clusters', example: 'aws eks list-clusters' },
    { id: 'eks-5', command: 'aws eks delete-cluster --name my-cluster', tool: 'AWS EKS', category: 'Orchestration', difficulty: 'hard', description: 'Delete cluster', example: 'aws eks delete-cluster --name dev-cluster' },
    { id: 'eks-6', command: 'aws eks create-nodegroup --cluster-name my-cluster', tool: 'AWS EKS', category: 'Orchestration', difficulty: 'hard', description: 'Create node group', example: 'aws eks create-nodegroup --cluster-name dev-cluster' },
    { id: 'eks-7', command: 'aws eks list-nodegroups --cluster-name my-cluster', tool: 'AWS EKS', category: 'Orchestration', difficulty: 'medium', description: 'List node groups', example: 'aws eks list-nodegroups --cluster-name dev-cluster' },
    { id: 'eks-8', command: 'aws eks describe-nodegroup --cluster-name my-cluster', tool: 'AWS EKS', category: 'Orchestration', difficulty: 'medium', description: 'Node group details', example: 'aws eks describe-nodegroup --cluster-name dev-cluster' },
    { id: 'eks-9', command: 'aws eks update-nodegroup-config', tool: 'AWS EKS', category: 'Orchestration', difficulty: 'hard', description: 'Update config', example: 'aws eks update-nodegroup-config' },
    { id: 'eks-10', command: 'eksctl create cluster', tool: 'AWS EKS', category: 'Orchestration', difficulty: 'medium', description: 'Create cluster via eksctl', example: 'eksctl create cluster' },

    // --- Infrastructure as Code ---

    // Terraform (15 commands)
    { id: 'tf-1', command: 'terraform init', tool: 'Terraform', category: 'IaC', difficulty: 'easy', description: 'Initialize Terraform', example: 'terraform init' },
    { id: 'tf-2', command: 'terraform plan', tool: 'Terraform', category: 'IaC', difficulty: 'medium', description: 'Generate execution plan', example: 'terraform plan' },
    { id: 'tf-3', command: 'terraform apply', tool: 'Terraform', category: 'IaC', difficulty: 'medium', description: 'Apply changes', example: 'terraform apply' },
    { id: 'tf-4', command: 'terraform destroy', tool: 'Terraform', category: 'IaC', difficulty: 'hard', description: 'Destroy infrastructure', example: 'terraform destroy' },
    { id: 'tf-5', command: 'terraform validate', tool: 'Terraform', category: 'IaC', difficulty: 'easy', description: 'Validate configuration', example: 'terraform validate' },
    { id: 'tf-6', command: 'terraform fmt', tool: 'Terraform', category: 'IaC', difficulty: 'easy', description: 'Format configuration', example: 'terraform fmt' },
    { id: 'tf-7', command: 'terraform show', tool: 'Terraform', category: 'IaC', difficulty: 'easy', description: 'Show state or plan', example: 'terraform show' },
    { id: 'tf-8', command: 'terraform output', tool: 'Terraform', category: 'IaC', difficulty: 'easy', description: 'Show outputs', example: 'terraform output' },
    { id: 'tf-9', command: 'terraform state list', tool: 'Terraform', category: 'IaC', difficulty: 'medium', description: 'List resources in state', example: 'terraform state list' },
    { id: 'tf-10', command: 'terraform state show aws_instance.web', tool: 'Terraform', category: 'IaC', difficulty: 'medium', description: 'Show resource details', example: 'terraform state show aws_instance.web' },
    { id: 'tf-11', command: 'terraform state mv aws_instance.old aws_instance.new', tool: 'Terraform', category: 'IaC', difficulty: 'hard', description: 'Move resource in state', example: 'terraform state mv aws_instance.old aws_instance.new' },
    { id: 'tf-12', command: 'terraform state rm aws_instance.bad', tool: 'Terraform', category: 'IaC', difficulty: 'hard', description: 'Remove resource from state', example: 'terraform state rm aws_instance.bad' },
    { id: 'tf-13', command: 'terraform import aws_instance.web i-123', tool: 'Terraform', category: 'IaC', difficulty: 'hard', description: 'Import existing resource', example: 'terraform import aws_instance.web i-123' },
    { id: 'tf-14', command: 'terraform workspace list', tool: 'Terraform', category: 'IaC', difficulty: 'easy', description: 'List workspaces', example: 'terraform workspace list' },
    { id: 'tf-15', command: 'terraform workspace new dev', tool: 'Terraform', category: 'IaC', difficulty: 'medium', description: 'Create new workspace', example: 'terraform workspace new dev' },

    // Ansible (15 commands)
    { id: 'ansible-1', command: 'ansible all -m ping', tool: 'Ansible', category: 'IaC', difficulty: 'easy', description: 'Ping all hosts', example: 'ansible all -m ping' },
    { id: 'ansible-2', command: 'ansible-playbook playbook.yml', tool: 'Ansible', category: 'IaC', difficulty: 'easy', description: 'Run a playbook', example: 'ansible-playbook site.yml' },
    { id: 'ansible-3', command: 'ansible-galaxy install geerlingguy.nginx', tool: 'Ansible', category: 'IaC', difficulty: 'medium', description: 'Install a role', example: 'ansible-galaxy install author.role' },
    { id: 'ansible-4', command: 'ansible-vault create secret.yml', tool: 'Ansible', category: 'IaC', difficulty: 'medium', description: 'Create encrypted file', example: 'ansible-vault create secret.yml' },
    { id: 'ansible-5', command: 'ansible-vault view secret.yml', tool: 'Ansible', category: 'IaC', difficulty: 'medium', description: 'View encrypted file', example: 'ansible-vault view secret.yml' },
    { id: 'ansible-6', command: 'ansible-vault edit secret.yml', tool: 'Ansible', category: 'IaC', difficulty: 'medium', description: 'Edit encrypted file', example: 'ansible-vault edit secret.yml' },
    { id: 'ansible-7', command: 'ansible-doc -l', tool: 'Ansible', category: 'IaC', difficulty: 'easy', description: 'List available modules', example: 'ansible-doc -l' },
    { id: 'ansible-8', command: 'ansible --version', tool: 'Ansible', category: 'IaC', difficulty: 'easy', description: 'Show version', example: 'ansible --version' },
    { id: 'ansible-9', command: 'ansible-inventory --list', tool: 'Ansible', category: 'IaC', difficulty: 'medium', description: 'List inventory', example: 'ansible-inventory --list' },
    { id: 'ansible-10', command: 'ansible-config view', tool: 'Ansible', category: 'IaC', difficulty: 'easy', description: 'View configuration', example: 'ansible-config view' },
    { id: 'ansible-11', command: 'ansible web -m shell -a "uptime"', tool: 'Ansible', category: 'IaC', difficulty: 'medium', description: 'Run shell command', example: 'ansible web -m shell -a "uptime"' },
    { id: 'ansible-12', command: 'ansible web -m copy -a "src=x dest=y"', tool: 'Ansible', category: 'IaC', difficulty: 'hard', description: 'Copy file to hosts', example: 'ansible web -m copy -a "src=file dest=/tmp"' },
    { id: 'ansible-13', command: 'ansible web -m apt -a "name=nginx state=present"', tool: 'Ansible', category: 'IaC', difficulty: 'hard', description: 'Install package', example: 'ansible web -m apt -a "name=nginx state=present"' },
    { id: 'ansible-14', command: 'ansible-pull -U https://github.com/repo/playbook.git', tool: 'Ansible', category: 'IaC', difficulty: 'hard', description: 'Pull and run playbook', example: 'ansible-pull -U https://github.com/repo/playbook.git' },
    { id: 'ansible-15', command: 'ansible-lint playbook.yml', tool: 'Ansible', category: 'IaC', difficulty: 'medium', description: 'Lint playbook', example: 'ansible-lint site.yml' },

    // --- Cloud Providers ---

    // AWS CLI (30 commands)
    { id: 'aws-1', command: 'aws configure', tool: 'AWS CLI', category: 'Cloud', difficulty: 'easy', description: 'Configure CLI', example: 'aws configure' },
    { id: 'aws-2', command: 'aws s3 ls', tool: 'AWS CLI', category: 'Cloud', difficulty: 'easy', description: 'List buckets', example: 'aws s3 ls' },
    { id: 'aws-3', command: 'aws s3 cp file.txt s3://my-bucket', tool: 'AWS CLI', category: 'Cloud', difficulty: 'easy', description: 'Copy file to S3', example: 'aws s3 cp file.txt s3://my-bucket' },
    { id: 'aws-4', command: 'aws s3 mb s3://my-bucket', tool: 'AWS CLI', category: 'Cloud', difficulty: 'medium', description: 'Make bucket', example: 'aws s3 mb s3://my-bucket' },
    { id: 'aws-5', command: 'aws s3 rb s3://my-bucket', tool: 'AWS CLI', category: 'Cloud', difficulty: 'medium', description: 'Remove bucket', example: 'aws s3 rb s3://my-bucket' },
    { id: 'aws-6', command: 'aws s3 sync . s3://my-bucket', tool: 'AWS CLI', category: 'Cloud', difficulty: 'medium', description: 'Sync directory to S3', example: 'aws s3 sync . s3://my-bucket' },
    { id: 'aws-7', command: 'aws ec2 describe-instances', tool: 'AWS CLI', category: 'Cloud', difficulty: 'easy', description: 'List instances', example: 'aws ec2 describe-instances' },
    { id: 'aws-8', command: 'aws ec2 run-instances --image-id ami-123', tool: 'AWS CLI', category: 'Cloud', difficulty: 'hard', description: 'Launch instance', example: 'aws ec2 run-instances --image-id ami-123' },
    { id: 'aws-9', command: 'aws ec2 stop-instances --instance-ids i-123', tool: 'AWS CLI', category: 'Cloud', difficulty: 'medium', description: 'Stop instance', example: 'aws ec2 stop-instances --instance-ids i-123' },
    { id: 'aws-10', command: 'aws ec2 start-instances --instance-ids i-123', tool: 'AWS CLI', category: 'Cloud', difficulty: 'medium', description: 'Start instance', example: 'aws ec2 start-instances --instance-ids i-123' },
    { id: 'aws-11', command: 'aws ec2 terminate-instances --instance-ids i-123', tool: 'AWS CLI', category: 'Cloud', difficulty: 'hard', description: 'Terminate instance', example: 'aws ec2 terminate-instances --instance-ids i-123' },
    { id: 'aws-12', command: 'aws lambda list-functions', tool: 'AWS CLI', category: 'Cloud', difficulty: 'easy', description: 'List functions', example: 'aws lambda list-functions' },
    { id: 'aws-13', command: 'aws lambda invoke --function-name my-func out.json', tool: 'AWS CLI', category: 'Cloud', difficulty: 'medium', description: 'Invoke function', example: 'aws lambda invoke --function-name my-func out.json' },
    { id: 'aws-14', command: 'aws iam list-users', tool: 'AWS CLI', category: 'Cloud', difficulty: 'easy', description: 'List users', example: 'aws iam list-users' },
    { id: 'aws-15', command: 'aws iam create-user --user-name new-user', tool: 'AWS CLI', category: 'Cloud', difficulty: 'medium', description: 'Create user', example: 'aws iam create-user --user-name new-user' },
    { id: 'aws-16', command: 'aws rds describe-db-instances', tool: 'AWS CLI', category: 'Cloud', difficulty: 'easy', description: 'List DB instances', example: 'aws rds describe-db-instances' },
    { id: 'aws-17', command: 'aws ecr get-login-password', tool: 'AWS CLI', category: 'Cloud', difficulty: 'medium', description: 'Get ECR login password', example: 'aws ecr get-login-password' },
    { id: 'aws-18', command: 'aws cloudfront create-invalidation', tool: 'AWS CLI', category: 'Cloud', difficulty: 'hard', description: 'Invalidate cache', example: 'aws cloudfront create-invalidation' },
    { id: 'aws-19', command: 'aws route53 list-hosted-zones', tool: 'AWS CLI', category: 'Cloud', difficulty: 'medium', description: 'List hosted zones', example: 'aws route53 list-hosted-zones' },
    { id: 'aws-20', command: 'aws sns publish --topic-arn arn --message "Hello"', tool: 'AWS CLI', category: 'Cloud', difficulty: 'medium', description: 'Publish to SNS', example: 'aws sns publish --topic-arn arn --message "Hello"' },
    { id: 'aws-21', command: 'aws sqs list-queues', tool: 'AWS CLI', category: 'Cloud', difficulty: 'easy', description: 'List queues', example: 'aws sqs list-queues' },
    { id: 'aws-22', command: 'aws dynamodb list-tables', tool: 'AWS CLI', category: 'Cloud', difficulty: 'easy', description: 'List tables', example: 'aws dynamodb list-tables' },
    { id: 'aws-23', command: 'aws sts get-caller-identity', tool: 'AWS CLI', category: 'Cloud', difficulty: 'easy', description: 'Get caller identity', example: 'aws sts get-caller-identity' },
    { id: 'aws-24', command: 'aws logs tail /aws/lambda/func --follow', tool: 'AWS CLI', category: 'Cloud', difficulty: 'medium', description: 'Tail CloudWatch logs', example: 'aws logs tail /aws/lambda/func --follow' },
    { id: 'aws-25', command: 'aws cloudwatch list-metrics', tool: 'AWS CLI', category: 'Cloud', difficulty: 'easy', description: 'List metrics', example: 'aws cloudwatch list-metrics' },
    { id: 'aws-26', command: 'aws ssm start-session --target i-123', tool: 'AWS CLI', category: 'Cloud', difficulty: 'medium', description: 'Start SSM session', example: 'aws ssm start-session --target i-123' },
    { id: 'aws-27', command: 'aws elbv2 describe-load-balancers', tool: 'AWS CLI', category: 'Cloud', difficulty: 'easy', description: 'List load balancers', example: 'aws elbv2 describe-load-balancers' },
    { id: 'aws-28', command: 'aws autoscaling describe-auto-scaling-groups', tool: 'AWS CLI', category: 'Cloud', difficulty: 'easy', description: 'List ASGs', example: 'aws autoscaling describe-auto-scaling-groups' },
    { id: 'aws-29', command: 'aws eks update-kubeconfig', tool: 'AWS CLI', category: 'Cloud', difficulty: 'medium', description: 'Update kubeconfig', example: 'aws eks update-kubeconfig' },
    { id: 'aws-30', command: 'aws organizations list-accounts', tool: 'AWS CLI', category: 'Cloud', difficulty: 'medium', description: 'List accounts', example: 'aws organizations list-accounts' },

    // --- Operating Systems ---

    // Bash (30 commands)
    { id: 'bash-1', command: 'ls -la', tool: 'Bash', category: 'OS & Scripting', difficulty: 'easy', description: 'List all files detailed', example: 'ls -la' },
    { id: 'bash-2', command: 'cd /var/log', tool: 'Bash', category: 'OS & Scripting', difficulty: 'easy', description: 'Change directory', example: 'cd /var/log' },
    { id: 'bash-3', command: 'pwd', tool: 'Bash', category: 'OS & Scripting', difficulty: 'easy', description: 'Print working directory', example: 'pwd' },
    { id: 'bash-4', command: 'mkdir -p my/dir', tool: 'Bash', category: 'OS & Scripting', difficulty: 'easy', description: 'Make directory recursively', example: 'mkdir -p my/dir' },
    { id: 'bash-5', command: 'rm -rf my-dir', tool: 'Bash', category: 'OS & Scripting', difficulty: 'medium', description: 'Remove recursively', example: 'rm -rf my-dir' },
    { id: 'bash-6', command: 'cp -r src dest', tool: 'Bash', category: 'OS & Scripting', difficulty: 'easy', description: 'Copy recursively', example: 'cp -r src dest' },
    { id: 'bash-7', command: 'mv old.txt new.txt', tool: 'Bash', category: 'OS & Scripting', difficulty: 'easy', description: 'Move or rename', example: 'mv old.txt new.txt' },
    { id: 'bash-8', command: 'touch file.txt', tool: 'Bash', category: 'OS & Scripting', difficulty: 'easy', description: 'Create empty file', example: 'touch file.txt' },
    { id: 'bash-9', command: 'cat file.txt', tool: 'Bash', category: 'OS & Scripting', difficulty: 'easy', description: 'Display file content', example: 'cat file.txt' },
    { id: 'bash-10', command: 'grep -r "error" .', tool: 'Bash', category: 'OS & Scripting', difficulty: 'medium', description: 'Search text recursively', example: 'grep -r "error" .' },
    { id: 'bash-11', command: 'find . -name "*.log"', tool: 'Bash', category: 'OS & Scripting', difficulty: 'medium', description: 'Find files by name', example: 'find . -name "*.log"' },
    { id: 'bash-12', command: 'chmod +x script.sh', tool: 'Bash', category: 'OS & Scripting', difficulty: 'medium', description: 'Make executable', example: 'chmod +x script.sh' },
    { id: 'bash-13', command: 'chown user:group file', tool: 'Bash', category: 'OS & Scripting', difficulty: 'medium', description: 'Change owner', example: 'chown user:group file' },
    { id: 'bash-14', command: 'ps aux | grep node', tool: 'Bash', category: 'OS & Scripting', difficulty: 'medium', description: 'List specific processes', example: 'ps aux | grep node' },
    { id: 'bash-15', command: 'top', tool: 'Bash', category: 'OS & Scripting', difficulty: 'easy', description: 'Monitor processes', example: 'top' },
    { id: 'bash-16', command: 'kill -9 1234', tool: 'Bash', category: 'OS & Scripting', difficulty: 'medium', description: 'Force kill process', example: 'kill -9 1234' },
    { id: 'bash-17', command: 'df -h', tool: 'Bash', category: 'OS & Scripting', difficulty: 'easy', description: 'Show disk usage', example: 'df -h' },
    { id: 'bash-18', command: 'du -sh directory', tool: 'Bash', category: 'OS & Scripting', difficulty: 'easy', description: 'Show directory size', example: 'du -sh directory' },
    { id: 'bash-19', command: 'tar -czvf arc.tar.gz dir', tool: 'Bash', category: 'OS & Scripting', difficulty: 'hard', description: 'Compress directory', example: 'tar -czvf arc.tar.gz dir' },
    { id: 'bash-20', command: 'tar -xzvf arc.tar.gz', tool: 'Bash', category: 'OS & Scripting', difficulty: 'hard', description: 'Extract archive', example: 'tar -xzvf arc.tar.gz' },
    { id: 'bash-21', command: 'ssh user@host', tool: 'Bash', category: 'OS & Scripting', difficulty: 'medium', description: 'SSH connect', example: 'ssh user@host' },
    { id: 'bash-22', command: 'scp file user@host:/tmp', tool: 'Bash', category: 'OS & Scripting', difficulty: 'medium', description: 'Secure copy', example: 'scp file user@host:/tmp' },
    { id: 'bash-23', command: 'curl -O https://example.com/file', tool: 'Bash', category: 'OS & Scripting', difficulty: 'medium', description: 'Download file', example: 'curl -O URL' },
    { id: 'bash-24', command: 'wget https://example.com/file', tool: 'Bash', category: 'OS & Scripting', difficulty: 'medium', description: 'Download file', example: 'wget URL' },
    { id: 'bash-25', command: 'echo "text" > file.txt', tool: 'Bash', category: 'OS & Scripting', difficulty: 'easy', description: 'Write to file', example: 'echo "text" > file.txt' },
    { id: 'bash-26', command: 'head -n 5 file.txt', tool: 'Bash', category: 'OS & Scripting', difficulty: 'easy', description: 'Show first 5 lines', example: 'head -n 5 file.txt' },
    { id: 'bash-27', command: 'tail -f /var/log/syslog', tool: 'Bash', category: 'OS & Scripting', difficulty: 'medium', description: 'Follow log file', example: 'tail -f /var/log/syslog' },
    { id: 'bash-28', command: 'history', tool: 'Bash', category: 'OS & Scripting', difficulty: 'easy', description: 'Show command history', example: 'history' },
    { id: 'bash-29', command: 'systemctl status nginx', tool: 'Bash', category: 'OS & Scripting', difficulty: 'medium', description: 'Check service status', example: 'systemctl status nginx' },
    { id: 'bash-30', command: 'journalctl -u nginx -f', tool: 'Bash', category: 'OS & Scripting', difficulty: 'medium', description: 'Follow service logs', example: 'journalctl -u nginx -f' },

    // --- Monitoring & Logging ---

    // Prometheus (15 commands)
    { id: 'prom-1', command: 'promtool check config prometheus.yml', tool: 'Prometheus', category: 'Monitoring', difficulty: 'medium', description: 'Check configuration validity', example: 'promtool check config prometheus.yml' },
    { id: 'prom-2', command: 'promtool query instant http://localhost:9090 up', tool: 'Prometheus', category: 'Monitoring', difficulty: 'medium', description: 'Run instant query', example: 'promtool query instant http://localhost:9090 up' },
    { id: 'prom-3', command: 'up', tool: 'Prometheus', category: 'Monitoring', difficulty: 'easy', description: 'Check instance status (PromQL)', example: 'up' },
    { id: 'prom-4', command: 'rate(http_requests_total[5m])', tool: 'Prometheus', category: 'Monitoring', difficulty: 'medium', description: 'Request rate 5m (PromQL)', example: 'rate(http_requests_total[5m])' },
    { id: 'prom-5', command: 'histogram_quantile(0.95, sum(rate(bucket[5m]))', tool: 'Prometheus', category: 'Monitoring', difficulty: 'hard', description: '95th percentile (PromQL)', example: 'histogram_quantile(0.95, sum(rate(bucket[5m]))' },
    { id: 'prom-6', command: 'node_memory_MemAvailable_bytes', tool: 'Prometheus', category: 'Monitoring', difficulty: 'medium', description: 'Available memory (PromQL)', example: 'node_memory_MemAvailable_bytes' },
    { id: 'prom-7', command: 'node_cpu_seconds_total', tool: 'Prometheus', category: 'Monitoring', difficulty: 'medium', description: 'CPU usage (PromQL)', example: 'node_cpu_seconds_total' },
    { id: 'prom-8', command: 'container_memory_usage_bytes', tool: 'Prometheus', category: 'Monitoring', difficulty: 'medium', description: 'Container memory (PromQL)', example: 'container_memory_usage_bytes' },
    { id: 'prom-9', command: 'kube_pod_status_phase', tool: 'Prometheus', category: 'Monitoring', difficulty: 'medium', description: 'Pod status (PromQL)', example: 'kube_pod_status_phase' },
    { id: 'prom-10', command: 'alertmanager_notifications_total', tool: 'Prometheus', category: 'Monitoring', difficulty: 'medium', description: 'Alert count (PromQL)', example: 'alertmanager_notifications_total' },
    { id: 'prom-11', command: 'grafana-cli plugins list-remote', tool: 'Grafana', category: 'Monitoring', difficulty: 'easy', description: 'List available plugins', example: 'grafana-cli plugins list-remote' },
    { id: 'prom-12', command: 'grafana-cli plugins install grafana-piechart-panel', tool: 'Grafana', category: 'Monitoring', difficulty: 'medium', description: 'Install a plugin', example: 'grafana-cli plugins install grafana-piechart-panel' },
    { id: 'prom-13', command: 'grafana-cli admin reset-admin-password newpass', tool: 'Grafana', category: 'Monitoring', difficulty: 'hard', description: 'Reset admin password', example: 'grafana-cli admin reset-admin-password newpass' },
    { id: 'prom-14', command: 'sum without(instance)(rate(errors[5m]))', tool: 'Prometheus', category: 'Monitoring', difficulty: 'hard', description: 'Error rate agg (PromQL)', example: 'sum without(instance)(rate(errors[5m]))' },
    { id: 'prom-15', command: 'changes(process_start_time_seconds[1h])', tool: 'Prometheus', category: 'Monitoring', difficulty: 'medium', description: 'Restarts in 1h (PromQL)', example: 'changes(process_start_time_seconds[1h])' },
];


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

export function getCommandCountByTool(tool: string): number {
    return devopsCommands.filter(cmd => cmd.tool === tool).length;
}

export function getToolsWithCounts(): { tool: string; count: number }[] {
    const tools = getAllTools();
    return tools.map(tool => ({
        tool,
        count: getCommandCountByTool(tool)
    })).sort((a, b) => b.count - a.count);
}

export function getCommandsByTool(tool: string): DevOpsCommand[] {
    return devopsCommands.filter(cmd => cmd.tool === tool);
}

export function getRandomCommand(tool?: string | null, difficulty?: 'easy' | 'medium' | 'hard' | 'all'): DevOpsCommand {
    let filteredCommands = devopsCommands;

    if (tool && tool !== 'all') {
        filteredCommands = filteredCommands.filter(cmd => cmd.tool === tool);
    }

    if (difficulty && difficulty !== 'all') {
        filteredCommands = filteredCommands.filter(cmd => cmd.difficulty === difficulty);
    }

    // Safety fallback
    if (filteredCommands.length === 0) {
        if (tool && tool !== 'all') {
            filteredCommands = devopsCommands.filter(cmd => cmd.tool === tool);
        } else {
            filteredCommands = devopsCommands;
        }
    }

    const randomIndex = Math.floor(Math.random() * filteredCommands.length);
    return filteredCommands[randomIndex];
}

