############################
# Provider
############################
provider "aws" {
  region     = "us-west-2"
  access_key = var.aws_access_key
  secret_key = var.aws_secret_key
}

############################
# Variables
############################
variable "aws_access_key" {}
variable "aws_secret_key" {}

############################
# VPC
############################
resource "aws_vpc" "main" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_support   = true
  enable_dns_hostnames = true

  tags = {
    Name = "devops-vpc"
  }
}

############################
# Internet Gateway
############################
resource "aws_internet_gateway" "igw" {
  vpc_id = aws_vpc.main.id

  tags = {
    Name = "devops-igw"
  }
}

############################
# Public Subnet
############################
resource "aws_subnet" "public_subnet" {
  vpc_id                  = aws_vpc.main.id
  cidr_block              = "10.0.1.0/24"
  availability_zone       = "us-west-2a"
  map_public_ip_on_launch = true

  tags = {
    Name = "public-subnet"
  }
}

############################
# Route Table
############################
resource "aws_route_table" "public_rt" {
  vpc_id = aws_vpc.main.id

  route {
    cidr_block = "0.0.0.0/0"
    gateway_id = aws_internet_gateway.igw.id
  }

  tags = {
    Name = "public-rt"
  }
}

resource "aws_route_table_association" "public_assoc" {
  subnet_id      = aws_subnet.public_subnet.id
  route_table_id = aws_route_table.public_rt.id
}

############################
# Security Group
############################
resource "aws_security_group" "allow_services" {
  name        = "allow_services"
  description = "Allow SSH, App, Prometheus, Grafana"
  vpc_id      = aws_vpc.main.id

  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    from_port   = 3000
    to_port     = 4000
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    from_port   = 9090
    to_port     = 9090
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

############################
# Key Pair
############################
resource "tls_private_key" "dev_key_gen" {
  algorithm = "RSA"
  rsa_bits  = 2048
}

resource "local_file" "save_pem" {
  filename        = "${path.module}/devops_key.pem"
  content         = tls_private_key.dev_key_gen.private_key_pem
  file_permission = "0400"
}

resource "aws_key_pair" "dev_key" {
  key_name   = "devops_key"
  public_key = tls_private_key.dev_key_gen.public_key_openssh
}

############################
# EC2 Instances (2)
############################
resource "aws_instance" "app_server" {
  count                  = 2
  ami                    = "ami-00f46ccd1cbfb363e"
  instance_type          = "t2.micro"
  key_name               = aws_key_pair.dev_key.key_name
  subnet_id              = aws_subnet.public_subnet.id
  vpc_security_group_ids = [aws_security_group.allow_services.id]

  user_data = <<-EOF
              #!/bin/bash
              apt update -y
              apt install -y docker.io docker-compose
              systemctl start docker
              systemctl enable docker
              usermod -aG docker ubuntu
              EOF

  tags = {
    Name = "DevOps-Instance-${count.index + 1}"
  }
}

############################
# Outputs
############################
output "instance_ips" {
  value = aws_instance.app_server[*].public_ip
}

output "ssh_commands" {
  value = [
    for ip in aws_instance.app_server[*].public_ip :
    "ssh -i devops_key.pem ubuntu@${ip}"
  ]
}
