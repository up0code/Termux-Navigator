import type { CommandsData } from "./types";

export const termuxCommands: CommandsData = {
    basic: {
        title: "Basic Navigation",
        icon: "Terminal",
        commands: [
            {
                title: "List Directory Contents",
                command: "ls",
                description: "List files and directories",
                difficulty: "beginner",
                syntax: "ls [options] [directory]",
                examples: ["ls", "ls -l", "ls -a", "ls -la", "ls /sdcard"],
                warning: "Use 'ls -a' to see hidden files (starting with .)",
                related: "pwd, cd, dir"
            },
            {
                title: "Change Directory",
                command: "cd",
                description: "Change current working directory",
                difficulty: "beginner",
                syntax: "cd [directory]",
                examples: ["cd /sdcard", "cd ..", "cd ~", "cd - (go back)"],
                related: "pwd, ls"
            },
            {
                title: "Print Working Directory",
                command: "pwd",
                description: "Show current directory path",
                difficulty: "beginner",
                examples: ["pwd"],
                related: "cd, ls"
            },
            {
                title: "Clear Screen",
                command: "clear",
                description: "Clear terminal screen",
                difficulty: "beginner",
                examples: ["clear", "ctrl+l (shortcut)"]
            },
            {
                title: "Command History",
                command: "history",
                description: "Show command history",
                difficulty: "beginner",
                examples: ["history", "history 10", "!15 (run command #15)", "!! (repeat last command)"]
            },
            {
                title: "Show Date & Time",
                command: "date",
                description: "Display current date and time",
                difficulty: "beginner",
                examples: ["date", "date '+%Y-%m-%d'", "date '+%H:%M:%S'"]
            },
            {
                title: "Display Calendar",
                command: "cal",
                description: "Show calendar",
                difficulty: "beginner",
                examples: ["cal", "cal 2024", "cal 12 2024"]
            }
        ]
    },
    files: {
        title: "File Operations",
        icon: "File",
        commands: [
            {
                title: "Create Directory",
                command: "mkdir",
                description: "Create new directory",
                difficulty: "beginner",
                syntax: "mkdir [options] directory_name",
                examples: ["mkdir newfolder", "mkdir -p parent/child", "mkdir dir1 dir2 dir3"]
            },
            {
                title: "Remove Files/Directories",
                command: "rm",
                description: "Remove files or directories",
                difficulty: "beginner",
                syntax: "rm [options] file/directory",
                examples: ["rm file.txt", "rm -r folder/", "rm -f file.txt", "rm -rf folder/"],
                warning: "⚠️ DANGEROUS: 'rm -rf /' can destroy system! Be careful with -rf"
            },
            {
                title: "Copy Files",
                command: "cp",
                description: "Copy files and directories",
                difficulty: "beginner",
                syntax: "cp [options] source destination",
                examples: ["cp file1.txt file2.txt", "cp -r dir1/ dir2/", "cp -v file.txt backup/"]
            },
            {
                title: "Move/Rename Files",
                command: "mv",
                description: "Move or rename files and directories",
                difficulty: "beginner",
                syntax: "mv [options] source destination",
                examples: ["mv old.txt new.txt", "mv file.txt /sdcard/", "mv *.txt archive/"]
            },
            {
                title: "View File Content",
                command: "cat",
                description: "Display file contents",
                difficulty: "beginner",
                syntax: "cat [options] file",
                examples: ["cat file.txt", "cat file1.txt file2.txt", "cat > newfile.txt (create)"]
            },
            {
                title: "Page Through File",
                command: "less",
                description: "View file page by page",
                difficulty: "intermediate",
                examples: ["less file.txt", "less -N file.txt (show line numbers)"],
                related: "more, cat"
            },
            {
                title: "File Type",
                command: "file",
                description: "Determine file type",
                difficulty: "beginner",
                examples: ["file document.pdf", "file script.sh", "file image.jpg"]
            },
            {
                title: "Find Files",
                command: "find",
                description: "Search for files in directory hierarchy",
                difficulty: "intermediate",
                syntax: "find [path] [expression]",
                examples: [
                    "find /sdcard -name '*.txt'",
                    "find . -type f -name '*.mp3'",
                    "find / -size +100M",
                    "find . -mtime -7 (modified last 7 days)"
                ]
            },
            {
                title: "Locate Files",
                command: "locate",
                description: "Find files by name (uses database)",
                difficulty: "beginner",
                examples: ["locate filename", "locate *.conf", "updatedb (update database first)"]
            },
            {
                title: "Disk Usage",
                command: "du",
                description: "Estimate file space usage",
                difficulty: "beginner",
                examples: ["du -sh /sdcard", "du -h --max-depth=1", "du -ah | sort -rh"]
            },
            {
                title: "Disk Free Space",
                command: "df",
                description: "Display disk space usage",
                difficulty: "beginner",
                examples: ["df -h", "df -h /sdcard", "df -i (inode usage)"]
            }
        ]
    },
    permissions: {
        title: "Permissions & Ownership",
        icon: "Lock",
        commands: [
            {
                title: "Change File Mode",
                command: "chmod",
                description: "Change file permissions",
                difficulty: "intermediate",
                syntax: "chmod [options] mode file",
                examples: [
                    "chmod 755 script.sh",
                    "chmod +x file (add execute)",
                    "chmod u+r file (user read)",
                    "chmod a-w file (remove write for all)"
                ],
                warning: "Common modes: 755 (rwxr-xr-x), 644 (rw-r--r--), 777 (rwxrwxrwx - dangerous)"
            },
            {
                title: "Change Owner",
                command: "chown",
                description: "Change file owner and group",
                difficulty: "advanced",
                syntax: "chown [options] owner:group file",
                examples: ["chown user:group file.txt", "chown user file.txt", "chown -R user:group directory/"]
            },
            {
                title: "Change Group",
                command: "chgrp",
                description: "Change group ownership",
                difficulty: "advanced",
                examples: ["chgrp groupname file.txt", "chgrp -R groupname directory/"]
            },
            {
                title: "Default Permissions",
                command: "umask",
                description: "Set default file creation permissions",
                difficulty: "advanced",
                examples: ["umask", "umask 022", "umask 002"]
            },
            {
                title: "File Access Control Lists",
                command: "getfacl",
                description: "Get file access control lists",
                difficulty: "advanced",
                examples: ["getfacl file.txt", "setfacl -m u:username:rw file.txt"]
            }
        ]
    },
    text: {
        title: "Text Processing",
        icon: "FileText",
        commands: [
            {
                title: "Search Text Patterns",
                command: "grep",
                description: "Search for patterns in files",
                difficulty: "intermediate",
                syntax: "grep [options] pattern [file...]",
                examples: [
                    "grep 'error' log.txt",
                    "grep -r 'TODO' . (recursive)",
                    "grep -i 'warning' file.txt (case insensitive)",
                    "grep -v 'debug' file.txt (invert match)"
                ]
            },
            {
                title: "Stream Editor",
                command: "sed",
                description: "Stream editor for filtering/transforming text",
                difficulty: "advanced",
                syntax: "sed [options] 'command' file",
                examples: [
                    "sed 's/old/new/g' file.txt",
                    "sed '/pattern/d' file.txt (delete lines)",
                    "sed -n '10,20p' file.txt (print lines 10-20)"
                ]
            },
            {
                title: "Pattern Scanning",
                command: "awk",
                description: "Pattern scanning and processing language",
                difficulty: "advanced",
                examples: [
                    "awk '{print $1}' file.txt (print first column)",
                    "awk '/error/ {print}' log.txt",
                    "awk -F',' '{print $2}' data.csv"
                ]
            },
            {
                title: "Word Count",
                command: "wc",
                description: "Count lines, words, and characters",
                difficulty: "beginner",
                examples: ["wc file.txt", "wc -l file.txt (lines only)", "wc -w file.txt (words only)"]
            },
            {
                title: "Sort Lines",
                command: "sort",
                description: "Sort lines of text files",
                difficulty: "beginner",
                examples: ["sort file.txt", "sort -r file.txt (reverse)", "sort -n file.txt (numeric)"]
            },
            {
                title: "Remove Duplicates",
                command: "uniq",
                description: "Report or omit repeated lines",
                difficulty: "beginner",
                examples: ["uniq file.txt", "uniq -c file.txt (count occurrences)", "sort file.txt | uniq"]
            },
            {
                title: "Cut Sections",
                command: "cut",
                description: "Remove sections from each line of files",
                difficulty: "intermediate",
                examples: ["cut -d',' -f1 file.csv", "cut -c1-10 file.txt", "echo 'hello' | cut -c2-4"]
            },
            {
                title: "Join Lines",
                command: "paste",
                description: "Merge lines of files",
                difficulty: "intermediate",
                examples: ["paste file1.txt file2.txt", "paste -d',' file1 file2"]
            },
            {
                title: "Translate Characters",
                command: "tr",
                description: "Translate or delete characters",
                difficulty: "intermediate",
                examples: ["echo 'hello' | tr 'a-z' 'A-Z'", "tr -d '0-9' < file.txt"]
            }
        ]
    },
    git: {
        title: "Git Version Control",
        icon: "GitFork",
        commands: [
            {
                title: "Clone Repository",
                command: "git clone",
                description: "Clone a repository into a new directory",
                difficulty: "beginner",
                syntax: "git clone [url] [directory]",
                examples: [
                    "git clone https://github.com/user/repo.git",
                    "git clone --depth 1 https://github.com/user/repo.git (shallow clone)"
                ]
            },
            {
                title: "Initialize Repository",
                command: "git init",
                description: "Create an empty Git repository",
                difficulty: "beginner",
                examples: ["git init", "git init project-name"]
            },
            {
                title: "Check Status",
                command: "git status",
                description: "Show working tree status",
                difficulty: "beginner",
                examples: ["git status", "git status -s (short format)"]
            },
            {
                title: "Add Files to Stage",
                command: "git add",
                description: "Add file contents to the index",
                difficulty: "beginner",
                syntax: "git add [file...]",
                examples: [
                    "git add file.txt",
                    "git add . (all files)",
                    "git add *.js (wildcard)",
                    "git add -p (interactive)"
                ]
            },
            {
                title: "Commit Changes",
                command: "git commit",
                description: "Record changes to repository",
                difficulty: "beginner",
                syntax: "git commit -m \"message\"",
                examples: [
                    "git commit -m \"Initial commit\"",
                    "git commit -am \"Quick commit\" (add & commit)",
                    "git commit --amend (modify last commit)"
                ]
            },
            {
                title: "Push to Remote",
                command: "git push",
                description: "Update remote refs along with associated objects",
                difficulty: "beginner",
                syntax: "git push [remote] [branch]",
                examples: [
                    "git push origin main",
                    "git push -u origin main (set upstream)",
                    "git push --force (force push - dangerous)"
                ]
            },
            {
                title: "Pull from Remote",
                command: "git pull",
                description: "Fetch from and integrate with another repository",
                difficulty: "beginner",
                examples: [
                    "git pull origin main",
                    "git pull --rebase (rebase instead of merge)"
                ]
            },
            {
                title: "Fetch Updates",
                command: "git fetch",
                description: "Download objects and refs from another repository",
                difficulty: "intermediate",
                examples: ["git fetch origin", "git fetch --all"]
            },
            {
                title: "List Branches",
                command: "git branch",
                description: "List, create, or delete branches",
                difficulty: "beginner",
                examples: [
                    "git branch (list branches)",
                    "git branch new-feature (create branch)",
                    "git branch -d old-branch (delete)",
                    "git branch -m new-name (rename)"
                ]
            },
            {
                title: "Switch Branches",
                command: "git checkout",
                description: "Switch branches or restore working tree files",
                difficulty: "beginner",
                examples: [
                    "git checkout main",
                    "git checkout -b feature-branch (create & switch)",
                    "git checkout -- file.txt (discard changes)"
                ]
            },
            {
                title: "New Switch (Git 2.23+)",
                command: "git switch",
                description: "Switch branches (newer command)",
                difficulty: "intermediate",
                examples: [
                    "git switch main",
                    "git switch -c new-branch"
                ]
            },
            {
                title: "Merge Branches",
                command: "git merge",
                description: "Join two or more development histories together",
                difficulty: "intermediate",
                examples: [
                    "git merge feature-branch",
                    "git merge --no-ff feature-branch (no fast-forward)"
                ]
            },
            {
                title: "Rebase Branch",
                command: "git rebase",
                description: "Reapply commits on top of another base tip",
                difficulty: "advanced",
                examples: [
                    "git rebase main",
                    "git rebase -i HEAD~3 (interactive)"
                ],
                warning: "⚠️ Don't rebase shared/public branches!"
            },
            {
                title: "Stash Changes",
                command: "git stash",
                description: "Stash changes in dirty working directory",
                difficulty: "intermediate",
                examples: [
                    "git stash (save changes)",
                    "git stash list",
                    "git stash pop (apply and remove)",
                    "git stash apply (apply but keep)"
                ]
            },
            {
                title: "View Commit History",
                command: "git log",
                description: "Show commit logs",
                difficulty: "beginner",
                examples: [
                    "git log",
                    "git log --oneline",
                    "git log --graph --oneline",
                    "git log -p (show changes)"
                ]
            },
            {
                title: "Show Changes",
                command: "git diff",
                description: "Show changes between commits, commit and working tree, etc",
                difficulty: "intermediate",
                examples: [
                    "git diff (unstaged changes)",
                    "git diff --staged (staged changes)",
                    "git diff HEAD~1 (compare with previous commit)"
                ]
            },
            {
                title: "Remote Repositories",
                command: "git remote",
                description: "Manage set of tracked repositories",
                difficulty: "intermediate",
                examples: [
                    "git remote -v (list remotes)",
                    "git remote add origin url",
                    "git remote remove origin"
                ]
            },
            {
                title: "Tagging",
                command: "git tag",
                description: "Create, list, delete or verify tags",
                difficulty: "advanced",
                examples: [
                    "git tag v1.0.0 (lightweight tag)",
                    "git tag -a v1.0.0 -m \"Version 1.0.0\" (annotated)",
                    "git push --tags (push tags to remote)"
                ]
            },
            {
                title: "Reset Changes",
                command: "git reset",
                description: "Reset current HEAD to specified state",
                difficulty: "advanced",
                examples: [
                    "git reset HEAD~1 (soft reset)",
                    "git reset --hard HEAD~1 (hard reset - dangerous)",
                    "git reset file.txt (unstage file)"
                ]
            },
            {
                title: "Restore Files",
                command: "git restore",
                description: "Restore working tree files (Git 2.23+)",
                difficulty: "intermediate",
                examples: [
                    "git restore file.txt (discard changes)",
                    "git restore --staged file.txt (unstage)"
                ]
            }
        ]
    },
    network: {
        title: "Network Commands",
        icon: "Wifi",
        commands: [
            {
                title: "Test Connectivity",
                command: "ping",
                description: "Send ICMP ECHO_REQUEST to network hosts",
                difficulty: "beginner",
                examples: ["ping google.com", "ping -c 4 8.8.8.8", "ping -i 2 example.com"]
            },
            {
                title: "Network Configuration",
                command: "ifconfig",
                description: "Configure network interface parameters",
                difficulty: "intermediate",
                examples: ["ifconfig", "ifconfig wlan0", "ifconfig eth0 up"]
            },
            {
                title: "IP Configuration",
                command: "ip",
                description: "Show/manipulate routing, devices, policy routing and tunnels",
                difficulty: "intermediate",
                examples: ["ip addr show", "ip route show", "ip link set wlan0 up"]
            },
            {
                title: "Download Files",
                command: "wget",
                description: "Non-interactive network downloader",
                difficulty: "beginner",
                examples: [
                    "wget https://example.com/file.zip",
                    "wget -O output.zip https://example.com/file.zip",
                    "wget -c https://example.com/large.iso (resume)"
                ]
            },
            {
                title: "Transfer Data",
                command: "curl",
                description: "Transfer data from or to a server",
                difficulty: "intermediate",
                examples: [
                    "curl https://example.com",
                    "curl -O https://example.com/file.zip",
                    "curl -H \"Authorization: Bearer token\" https://api.example.com"
                ]
            },
            {
                title: "SSH Client",
                command: "ssh",
                description: "OpenSSH SSH client (remote login program)",
                difficulty: "intermediate",
                syntax: "ssh [user@]hostname [command]",
                examples: [
                    "ssh user@192.168.1.100",
                    "ssh -p 2222 user@host",
                    "ssh -i key.pem user@host"
                ]
            },
            {
                title: "Generate SSH Key",
                command: "ssh-keygen",
                description: "Authentication key generation",
                difficulty: "intermediate",
                examples: [
                    "ssh-keygen -t rsa -b 4096",
                    "ssh-keygen -t ed25519",
                    "ssh-keygen -f ~/.ssh/id_rsa"
                ]
            },
            {
                title: "Copy SSH Key",
                command: "ssh-copy-id",
                description: "Install your public key in remote machine's authorized_keys",
                difficulty: "intermediate",
                examples: ["ssh-copy-id user@host"]
            },
            {
                title: "Secure Copy",
                command: "scp",
                description: "Secure copy (remote file copy program)",
                difficulty: "intermediate",
                examples: [
                    "scp file.txt user@host:/path/",
                    "scp user@host:/remote/file.txt .",
                    "scp -r folder/ user@host:/path/"
                ]
            },
            {
                title: "Network Statistics",
                command: "netstat",
                description: "Print network connections, routing tables, interface statistics",
                difficulty: "advanced",
                examples: ["netstat -tulpn", "netstat -r", "netstat -s"]
            },
            {
                title: "Socket Statistics",
                command: "ss",
                description: "Another utility to investigate sockets",
                difficulty: "advanced",
                examples: ["ss -tulpn", "ss -s"]
            },
            {
                title: "DNS Lookup",
                command: "nslookup",
                description: "Query Internet name servers interactively",
                difficulty: "intermediate",
                examples: ["nslookup google.com", "nslookup 8.8.8.8"]
            },
            {
                title: "Domain Information Groper",
                command: "dig",
                description: "DNS lookup utility",
                difficulty: "advanced",
                examples: ["dig google.com", "dig google.com MX", "dig @8.8.8.8 google.com"]
            },
            {
                title: "Trace Route",
                command: "traceroute",
                description: "Print the route packets trace to network host",
                difficulty: "advanced",
                examples: ["traceroute google.com", "traceroute -I google.com"]
            },
            {
                title: "Network Manager",
                command: "nmcli",
                description: "Command-line tool for NetworkManager",
                difficulty: "advanced",
                examples: ["nmcli device status", "nmcli connection show"]
            }
        ]
    },
    system: {
        title: "System Information",
        icon: "Settings",
        commands: [
            {
                title: "Process Status",
                command: "ps",
                description: "Report a snapshot of current processes",
                difficulty: "beginner",
                examples: ["ps aux", "ps -ef", "ps aux | grep python"]
            },
            {
                title: "Display Processes",
                command: "top",
                description: "Display Linux processes",
                difficulty: "intermediate",
                examples: ["top", "top -u username", "htop (improved version)"]
            },
            {
                title: "Kill Process",
                command: "kill",
                description: "Send signal to a process",
                difficulty: "intermediate",
                syntax: "kill [signal] PID",
                examples: [
                    "kill 1234",
                    "kill -9 1234 (force kill)",
                    "kill -l (list signals)",
                    "killall process_name"
                ]
            },
            {
                title: "Nice Value",
                command: "nice",
                description: "Run a program with modified scheduling priority",
                difficulty: "advanced",
                examples: ["nice -n 10 command", "renice 10 -p PID"]
            },
            {
                title: "System Information",
                command: "uname",
                description: "Print system information",
                difficulty: "beginner",
                examples: ["uname -a", "uname -r (kernel)", "uname -m (machine)"]
            },
            {
                title: "Memory Usage",
                command: "free",
                description: "Display amount of free and used memory",
                difficulty: "beginner",
                examples: ["free -h", "free -m", "free -g"]
            },
            {
                title: "Uptime",
                command: "uptime",
                description: "Tell how long system has been running",
                difficulty: "beginner",
                examples: ["uptime", "uptime -p"]
            },
            {
                title: "Load Average",
                command: "w",
                description: "Show who is logged on and what they are doing",
                difficulty: "beginner",
                examples: ["w", "who"]
            },
            {
                title: "Logged in Users",
                command: "who",
                description: "Show who is logged on",
                difficulty: "beginner",
                examples: ["who", "whoami", "users"]
            },
            {
                title: "Last Logins",
                command: "last",
                description: "Show listing of last logged in users",
                difficulty: "intermediate",
                examples: ["last", "last reboot", "last user"]
            },
            {
                title: "System Logs",
                command: "dmesg",
                description: "Print or control the kernel ring buffer",
                difficulty: "advanced",
                examples: ["dmesg", "dmesg | grep error", "dmesg -T"]
            },
            {
                title: "Journal Control",
                command: "journalctl",
                description: "Query the systemd journal",
                difficulty: "advanced",
                examples: [
                    "journalctl",
                    "journalctl -f (follow)",
                    "journalctl -u service-name",
                    "journalctl --since \"1 hour ago\""
                ]
            },
            {
                title: "System Control",
                command: "systemctl",
                description: "Control the systemd system and service manager",
                difficulty: "advanced",
                examples: [
                    "systemctl status",
                    "systemctl start service",
                    "systemctl stop service",
                    "systemctl enable service"
                ]
            }
        ]
    },
    compression: {
        title: "Archive & Compression",
        icon: "Archive",
        commands: [
            {
                title: "Tape Archive",
                command: "tar",
                description: "Archiving utility",
                difficulty: "intermediate",
                examples: [
                    "tar -czvf archive.tar.gz folder/",
                    "tar -xzvf archive.tar.gz",
                    "tar -tf archive.tar.gz (list)",
                    "tar -cvf archive.tar folder1/ folder2/"
                ]
            },
            {
                title: "GNU Zip",
                command: "gzip",
                description: "Compress or expand files",
                difficulty: "beginner",
                examples: ["gzip file.txt", "gzip -d file.txt.gz", "gunzip file.txt.gz"]
            },
            {
                title: "Bzip2 Compress",
                command: "bzip2",
                description: "Block-sorting file compressor",
                difficulty: "intermediate",
                examples: ["bzip2 file.txt", "bunzip2 file.txt.bz2"]
            },
            {
                title: "XZ Compression",
                command: "xz",
                description: "Compress or decompress .xz files",
                difficulty: "intermediate",
                examples: ["xz file.txt", "unxz file.txt.xz", "xz -d file.txt.xz"]
            },
            {
                title: "Zip Files",
                command: "zip",
                description: "Package and compress files",
                difficulty: "beginner",
                examples: [
                    "zip archive.zip file1.txt file2.txt",
                    "zip -r archive.zip folder/",
                    "unzip archive.zip",
                    "unzip -l archive.zip (list)"
                ]
            },
            {
                title: "7-Zip",
                command: "7z",
                description: "File archiver with high compression ratio",
                difficulty: "advanced",
                examples: [
                    "7z a archive.7z folder/",
                    "7z x archive.7z",
                    "7z l archive.7z (list)"
                ]
            }
        ]
    },
    users: {
        title: "User Management",
        icon: "Users",
        commands: [
            {
                title: "Current User",
                command: "whoami",
                description: "Print effective userid",
                difficulty: "beginner",
                examples: ["whoami"]
            },
            {
                title: "Switch User",
                command: "su",
                description: "Change user ID or become superuser",
                difficulty: "intermediate",
                examples: ["su", "su username", "su - (login shell)"]
            },
            {
                title: "Substitute User",
                command: "sudo",
                description: "Execute command as another user",
                difficulty: "intermediate",
                examples: [
                    "sudo command",
                    "sudo -i (root shell)",
                    "sudo -u username command",
                    "sudo !! (run last command with sudo)"
                ],
                warning: "Note: 'sudo' is not available in Termux by default"
            },
            {
                title: "Add User",
                command: "adduser",
                description: "Add a user to the system",
                difficulty: "advanced",
                examples: ["adduser username", "useradd username"]
            },
            {
                title: "Delete User",
                command: "deluser",
                description: "Remove a user from the system",
                difficulty: "advanced",
                examples: ["deluser username", "userdel username"]
            },
            {
                title: "Change Password",
                command: "passwd",
                description: "Change user password",
                difficulty: "beginner",
                examples: ["passwd", "passwd username"]
            },
            {
                title: "Group Membership",
                command: "groups",
                description: "Print group memberships for user",
                difficulty: "intermediate",
                examples: ["groups", "groups username"]
            },
            {
                title: "Add to Group",
                command: "usermod",
                description: "Modify a user account",
                difficulty: "advanced",
                examples: [
                    "usermod -aG groupname username",
                    "usermod -s /bin/bash username"
                ]
            }
        ]
    },
    environment: {
        title: "Environment Variables",
        icon: "Leaf",
        commands: [
            {
                title: "Print Environment",
                command: "env",
                description: "Print environment or run program in modified environment",
                difficulty: "intermediate",
                examples: ["env", "env | grep PATH", "env VAR=value command"]
            },
            {
                title: "Set Variable",
                command: "export",
                description: "Set export attribute for shell variables",
                difficulty: "intermediate",
                examples: [
                    "export PATH=$PATH:/new/path",
                    "export VAR=value",
                    "unset VAR (remove variable)"
                ]
            },
            {
                title: "Print Variable",
                command: "echo",
                description: "Display a line of text",
                difficulty: "beginner",
                examples: ["echo $PATH", "echo \"Hello World\"", "echo -e \"Line1\\nLine2\""]
            },
            {
                title: "Shell Variables",
                command: "set",
                description: "Set or unset shell options and positional parameters",
                difficulty: "advanced",
                examples: ["set", "set -x (debug)", "set +x (disable debug)"]
            },
            {
                title: "Print Working Directory to Variable",
                command: "pwd",
                description: "Often used in scripts to capture directory",
                difficulty: "beginner",
                examples: ["CURRENT_DIR=$(pwd)", "echo \"You are in: $(pwd)\""]
            }
        ]
    },
    termux: {
        title: "Termux Specific",
        icon: "Smartphone",
        commands: [
            {
                title: "Setup Storage",
                command: "termux-setup-storage",
                description: "Setup storage access for Termux",
                difficulty: "beginner",
                examples: ["termux-setup-storage"],
                warning: "This creates ~/storage directory with symlinks"
            },
            {
                title: "Change Repository",
                command: "termux-change-repo",
                description: "Change Termux package repository",
                difficulty: "intermediate",
                examples: ["termux-change-repo"]
            },
            {
                title: "Termux API",
                command: "termux-api",
                description: "Access Android APIs from Termux",
                difficulty: "advanced",
                examples: [
                    "termux-battery-status",
                    "termux-camera-photo",
                    "termux-clipboard-get",
                    "termux-location"
                ]
            },
            {
                title: "Termux Wake Lock",
                command: "termux-wake-lock",
                description: "Prevent CPU from sleeping",
                difficulty: "intermediate",
                examples: ["termux-wake-lock", "termux-wake-unlock"]
            },
            {
                title: "Termux Fix",
                command: "termux-fix-shebang",
                description: "Fix shebang in scripts for Termux",
                difficulty: "advanced",
                examples: ["termux-fix-shebang script.sh"]
            },
            {
                title: "Termux Info",
                command: "termux-info",
                description: "Display information about Termux installation",
                difficulty: "beginner",
                examples: ["termux-info"]
            },
            {
                title: "Termux Dialog",
                command: "termux-dialog",
                description: "Show dialogs from Termux",
                difficulty: "advanced",
                examples: ["termux-dialog confirm -t \"Title\" -i \"Message\""]
            },
            {
                title: "Termux Toast",
                command: "termux-toast",
                description: "Show toast messages",
                difficulty: "intermediate",
                examples: ["termux-toast -g top \"Hello from Termux!\""]
            },
            {
                title: "Termux TTS",
                command: "termux-tts-speak",
                description: "Text to speech in Termux",
                difficulty: "intermediate",
                examples: ["termux-tts-speak \"Hello World\""]
            },
            {
                title: "Termux Vibration",
                command: "termux-vibrate",
                description: "Vibrate the device",
                difficulty: "intermediate",
                examples: ["termux-vibrate -d 1000 (1 second)"]
            }
        ]
    },
    editors: {
        title: "Text Editors",
        icon: "FileEdit",
        commands: [
            {
                title: "Nano Editor",
                command: "nano",
                description: "Simple terminal text editor",
                difficulty: "beginner",
                examples: ["nano file.txt", "nano +10 file.txt (line 10)", "nano -w file.txt (no wrap)"]
            },
            {
                title: "Vi Editor",
                command: "vi",
                description: "Screen-oriented text editor",
                difficulty: "advanced",
                examples: ["vi file.txt", "vim file.txt (improved)"]
            },
            {
                title: "Emacs",
                command: "emacs",
                description: "Extensible text editor",
                difficulty: "advanced",
                examples: ["emacs file.txt", "emacs -nw file.txt (no window)"]
            }
        ]
    },
    scripting: {
        title: "Shell Scripting",
        icon: "ScrollText",
        commands: [
            {
                title: "Make Script Executable",
                command: "chmod +x",
                description: "Make file executable",
                difficulty: "beginner",
                examples: ["chmod +x script.sh", "./script.sh (run)"]
            },
            {
                title: "Shebang Line",
                command: "#!",
                description: "Specify interpreter for script",
                difficulty: "beginner",
                examples: ["#!/bin/bash", "#!/usr/bin/env python3", "#!/data/data/com.termux/files/usr/bin/bash"]
            },
            {
                title: "Shell Check",
                command: "shellcheck",
                description: "Static analysis tool for shell scripts",
                difficulty: "advanced",
                examples: ["shellcheck script.sh", "shellcheck -x script.sh"]
            },
            {
                title: "Debug Script",
                command: "bash -x",
                description: "Run script in debug mode",
                difficulty: "intermediate",
                examples: ["bash -x script.sh", "set -x (enable debug in script)"]
            }
        ]
    },
    monitoring: {
        title: "Monitoring & Logs",
        icon: "LineChart",
        commands: [
            {
                title: "Follow Log File",
                command: "tail",
                description: "Output last part of files",
                difficulty: "beginner",
                examples: [
                    "tail -f logfile.log",
                    "tail -n 100 file.txt",
                    "tail -f /var/log/syslog"
                ]
            },
            {
                title: "View Beginning of File",
                command: "head",
                description: "Output first part of files",
                difficulty: "beginner",
                examples: ["head -n 20 file.txt", "head -c 100 file.txt"]
            },
            {
                title: "Watch Command",
                command: "watch",
                description: "Execute program periodically",
                difficulty: "intermediate",
                examples: ["watch -n 1 free -h", "watch -d ls -l"]
            },
            {
                title: "Real-time Monitoring",
                command: "htop",
                description: "Interactive process viewer",
                difficulty: "intermediate",
                examples: ["htop", "htop -u username"]
            },
            {
                title: "IO Statistics",
                command: "iostat",
                description: "Report CPU and I/O statistics",
                difficulty: "advanced",
                examples: ["iostat", "iostat -dx 2"]
            },
            {
                title: "Virtual Memory Stats",
                command: "vmstat",
                description: "Report virtual memory statistics",
                difficulty: "advanced",
                examples: ["vmstat", "vmstat 2 10 (2 sec interval, 10 times)"]
            }
        ]
    },
    package: {
        title: "Package Management",
        icon: "Package",
        commands: [
            {
                title: "Update Package Lists",
                command: "pkg update",
                description: "Update package repository index",
                difficulty: "beginner",
                examples: ["pkg update"]
            },
            {
                title: "Upgrade Packages",
                command: "pkg upgrade",
                description: "Upgrade installed packages",
                difficulty: "beginner",
                examples: ["pkg upgrade", "apt upgrade"]
            },
            {
                title: "Install Package",
                command: "pkg install",
                description: "Install new package",
                difficulty: "beginner",
                syntax: "pkg install package_name",
                examples: [
                    "pkg install python",
                    "pkg install git nodejs",
                    "apt install package"
                ]
            },
            {
                title: "Uninstall Package",
                command: "pkg uninstall",
                description: "Remove installed package",
                difficulty: "beginner",
                examples: ["pkg uninstall python", "apt remove package"]
            },
            {
                title: "Search Packages",
                command: "pkg search",
                description: "Search for packages",
                difficulty: "beginner",
                examples: ["pkg search python", "apt search keyword"]
            },
            {
                title: "List Installed",
                command: "pkg list-installed",
                description: "List installed packages",
                difficulty: "beginner",
                examples: ["pkg list-installed", "dpkg -l"]
            },
            {
                title: "Show Package Info",
                command: "pkg show",
                description: "Display package information",
                difficulty: "intermediate",
                examples: ["pkg show python", "apt show package"]
            },
            {
                title: "Clean Cache",
                command: "pkg clean",
                description: "Clean package cache",
                difficulty: "intermediate",
                examples: ["pkg clean", "apt clean", "apt autoclean"]
            }
        ]
    }
};
