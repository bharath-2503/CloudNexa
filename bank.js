const banks=[
 [
  [
   1,
   "A company plans to use an Amazon Snowball Edge device to transfer files to the AWS Cloud. Which activities related to a Snowball Edge device are available to the company at no cost?",
   [
    "Use of the Snowball Edge appliance for a 10-day period",
    "The transfer of data out of Amazon S3 and to the Snowball Edge appliance",
    "The transfer of data from the Snowball Edge appliance into Amazon S3",
    "Daily use of the Snowball Edge appliance after 10 days"
   ],
   "C",
   "Snowball imports into S3 have no inbound transfer fee. Device use and exports can incur charges."
  ],
  [
   2,
   "A company has deployed applications on Amazon EC2 instances. The company needs to assess application vulnerabilities and must identify infrastructure deployments that do not meet best practices. Which AWS service can the company use to meet these requirements?",
   [
    "AWS Trusted Advisor",
    "Amazon Inspector",
    "AWS Config",
    "Amazon GuardDuty"
   ],
   "B",
   "Inspector scans EC2 workloads for software vulnerabilities and unintended network exposure."
  ],
  [
   3,
   "A company has a centralized group of users with large file storage requirements that have exceeded the space available on premises. The company wants to extend its file storage capabilities for this group while retaining the performance benefit of sharing content locally. What is the MOST operationally efficient AWS solution for this scenario?",
   [
    "Create an Amazon S3 bucket for each user. Mount each bucket by using an S3 file system mounting utility.",
    "Configure and deploy an AWS Storage Gateway file gateway. Connect each user's workstation to the file gateway.",
    "Move each user's working environment to Amazon WorkSpaces. Set up an Amazon WorkDocs account for each user.",
    "Deploy an Amazon EC2 instance and attach an Amazon Elastic Block Store (Amazon EBS) Provisioned IOPS volume. Share the EBS volume directly with the users."
   ],
   "B",
   "A file gateway stores files in S3 and caches frequently accessed content locally."
  ],
  [
   4,
   "According to security best practices, how should an Amazon EC2 instance be given access to an Amazon S3 bucket?",
   [
    "Hard code an IAM user's secret key and access key directly in the application, and upload the file.",
    "Store the IAM user's secret key and access key in a text file on the EC2 instance, read the keys, then upload the file.",
    "Have the EC2 instance assume a role to obtain the privileges to upload the file.",
    "Modify the S3 bucket policy so that any service can upload to it at any time."
   ],
   "C",
   "An instance role supplies rotating temporary credentials without embedding secrets in code."
  ],
  [
   5,
   "Which option is a customer responsibility when using Amazon DynamoDB under the AWS Shared Responsibility Model?",
   [
    "Physical security of DynamoDB",
    "Patching of DynamoDB",
    "Access to DynamoDB tables",
    "Encryption of data at rest in DynamoDB"
   ],
   "C",
   "AWS operates DynamoDB. The customer grants identities access to tables through policies."
  ],
  [
   6,
   "Which option is a perspective that includes foundational capabilities of the AWS Cloud Adoption Framework (AWS CAF)?",
   [
    "Sustainability",
    "Performance efficiency",
    "Governance",
    "Reliability"
   ],
   "C",
   "Governance guides decisions about risk, investments and oversight during cloud adoption."
  ],
  [
   7,
   "A company is running and managing its own Docker environment on Amazon EC2 instances. The company wants an alternative to help manage cluster size, scheduling, and environment maintenance. Which AWS service meets these requirements?",
   [
    "AWS Lambda",
    "Amazon RDS",
    "AWS Fargate",
    "Amazon Athena"
   ],
   "C",
   "Fargate runs containers without requiring the team to maintain a cluster of EC2 hosts."
  ],
  [
   8,
   "A company wants to run a NoSQL database on Amazon EC2 instances. Which task is the responsibility of AWS in this scenario?",
   [
    "Update the guest operating system of the EC2 instances.",
    "Maintain high availability at the database layer.",
    "Patch the physical infrastructure that hosts the EC2 instances.",
    "Configure the security group firewall."
   ],
   "C",
   "AWS maintains the physical hosts. The customer manages the guest OS and database on EC2."
  ],
  [
   9,
   "Which AWS services or tools can identify rightsizing opportunities for Amazon EC2 instances? (Choose two.)",
   [
    "AWS Cost Explorer",
    "AWS Billing Conductor",
    "Amazon CodeGuru",
    "Amazon SageMaker",
    "AWS Compute Optimizer"
   ],
   "AE",
   "Cost Explorer flags underused instances and Compute Optimizer recommends sizes from usage metrics."
  ],
  [
   10,
   "Which of the following are benefits of using AWS Trusted Advisor? (Choose two.)",
   [
    "Providing high-performance container orchestration",
    "Creating and rotating encryption keys",
    "Detecting underutilized resources to save costs",
    "Improving security by proactively monitoring the AWS environment",
    "Implementing enforced tagging across AWS resources"
   ],
   "CD",
   "Trusted Advisor checks for idle capacity and risky configurations such as unrestricted ports."
  ],
  [
   11,
   "A company wants to review its monthly costs of using Amazon EC2 and Amazon RDS for the past year. Which AWS service or tool provides this information?",
   [
    "AWS Trusted Advisor",
    "Cost Explorer",
    "Amazon Forecast",
    "Amazon CloudWatch"
   ],
   "B",
   "Cost Explorer groups historical spending by service and month."
  ],
  [
   12,
   "A company wants to migrate a critical application to AWS. The application has a short runtime. The application is invoked by changes in data or by shifts in system state. The company needs a compute solution that maximizes operational efficiency and minimizes the cost of running the application. Which AWS solution should the company use to meet these requirements?",
   [
    "Amazon EC2 On-Demand Instances",
    "AWS Lambda",
    "Amazon EC2 Reserved Instances",
    "Amazon EC2 Spot Instances"
   ],
   "B",
   "Lambda runs short functions in response to events and charges for usage instead of idle servers."
  ],
  [
   13,
   "Which AWS service or feature allows users to connect with and deploy AWS services programmatically?",
   [
    "AWS Management Console",
    "AWS Cloud9",
    "AWS CodePipeline",
    "AWS software development kits (SDKs)"
   ],
   "D",
   "SDK libraries let application code call AWS APIs directly."
  ],
  [
   14,
   "A company plans to create a data lake that uses Amazon S3. Which factor will have the MOST effect on cost?",
   [
    "The selection of S3 storage tiers",
    "Charges to transfer existing data into Amazon S3",
    "The addition of S3 bucket policies",
    "S3 ingest fees for each request"
   ],
   "A",
   "Storage classes have different per-GB prices and retrieval charges, especially important for a large lake."
  ],
  [
   15,
   "A company is launching an ecommerce application that must always be available. The application will run on Amazon EC2 instances continuously for the next 12 months. What is the MOST cost-effective instance purchasing option that meets these requirements?",
   [
    "Spot Instances",
    "Savings Plans",
    "Dedicated Hosts",
    "On-Demand Instances"
   ],
   "B",
   "Steady use for a year fits a one-year spending commitment without Spot interruption risk."
  ],
  [
   16,
   "Which AWS service or feature can a company use to determine which business unit is using specific AWS resources?",
   [
    "Cost allocation tags",
    "Key pairs",
    "Amazon Inspector",
    "AWS Trusted Advisor"
   ],
   "A",
   "Activated tags let billing reports group resource costs by department or business unit."
  ],
  [
   18,
   "Which AWS service or tool should a company use to centrally request and track service limit increases?",
   [
    "AWS Config",
    "Service Quotas",
    "AWS Service Catalog",
    "AWS Budgets"
   ],
   "B",
   "Service Quotas displays limits and tracks requests to raise them."
  ],
  [
   19,
   "Which documentation does AWS Artifact provide?",
   [
    "Amazon EC2 terms and conditions",
    "AWS ISO certifications",
    "A history of a company's AWS spending",
    "A list of previous-generation Amazon EC2 instance types"
   ],
   "B",
   "Artifact provides AWS compliance reports and certificates for independent audits."
  ],
  [
   20,
   "Which task requires using AWS account root user credentials?",
   [
    "Viewing billing information",
    "Changing the AWS Support plan",
    "Starting and stopping Amazon EC2 instances",
    "Opening an AWS Support case"
   ],
   "B",
   "This is a legacy answer. AWS now allows authorized IAM identities to change support plans, so no listed task strictly requires root."
  ],
  [
   21,
   "Which AWS service or feature allows a user to establish a dedicated network connection between a company's on-premises data center and the AWS Cloud?",
   [
    "AWS Direct Connect",
    "VPC peering",
    "AWS VPN",
    "Amazon Route 53"
   ],
   "A",
   "Direct Connect provides a dedicated network path from an on-premises facility to AWS."
  ],
  [
   22,
   "Which option is a physical location of the AWS global infrastructure?",
   [
    "AWS DataSync",
    "AWS Region",
    "Amazon Connect",
    "AWS Organizations"
   ],
   "B",
   "A Region is a geographic area containing multiple Availability Zones."
  ],
  [
   23,
   "A company wants to protect its AWS Cloud information, systems, and assets while performing risk assessment and mitigation tasks. Which pillar of the AWS Well-Architected Framework is supported by these goals?",
   [
    "Reliability",
    "Security",
    "Operational excellence",
    "Performance efficiency"
   ],
   "B",
   "The security pillar covers risk assessment and protection of information, systems and assets."
  ],
  [
   24,
   "What is the purpose of having an internet gateway within a VPC?",
   [
    "To create a VPN connection to the VPC",
    "To allow communication between the VPC and the internet",
    "To impose bandwidth constraints on internet traffic",
    "To load balance traffic from the internet across Amazon EC2 instances"
   ],
   "B",
   "An internet gateway provides a route between eligible VPC resources and the public internet."
  ],
  [
   25,
   "A company is running a monolithic on-premises application that does not scale and is difficult to maintain. The company has a plan to migrate the application to AWS and divide the application into microservices. Which best practice of the AWS Well-Architected Framework is the company following with this plan?",
   [
    "Integrate functional testing as part of AWS deployment.",
    "Use automation to deploy changes.",
    "Deploy the application to multiple locations.",
    "Implement loosely coupled dependencies."
   ],
   "D",
   "Separating services reduces dependencies so one component can change or scale independently."
  ],
  [
   26,
   "A company has an AWS account. The company wants to audit its password and access key rotation details for compliance purposes. Which AWS service or tool will meet this requirement?",
   [
    "IAM Access Analyzer",
    "AWS Artifact",
    "IAM credential report",
    "AWS Audit Manager"
   ],
   "C",
   "The report lists password changes and access key rotation dates for IAM users."
  ],
  [
   27,
   "A company wants to receive a notification when a specific AWS cost threshold is reached. Which AWS services or tools can the company use to meet this requirement? (Choose two.)",
   [
    "Amazon Simple Queue Service (Amazon SQS)",
    "AWS Budgets",
    "Cost Explorer",
    "Amazon CloudWatch",
    "AWS Cost and Usage Report"
   ],
   "BD",
   "Budgets alerts on spending thresholds. CloudWatch billing alarms can monitor estimated charges."
  ],
  [
   28,
   "Which AWS service or resource provides answers to the most frequently asked security- related questions that AWS receives from its users?",
   [
    "AWS Artifact",
    "Amazon Connect",
    "AWS Chatbot",
    "AWS Knowledge Center"
   ],
   "D",
   "The Knowledge Center publishes answers to recurring technical and security questions."
  ],
  [
   29,
   "Which tasks are customer responsibilities, according to the AWS shared responsibility model? (Choose two.)",
   [
    "Configure the AWS provided security group firewall.",
    "Classify company assets in the AWS Cloud.",
    "Determine which Availability Zones to use for Amazon S3 buckets.",
    "Patch or upgrade Amazon DynamoDB.",
    "Select Amazon EC2 instances to run AWS Lambda on."
   ],
   "AB",
   "AWS supplies security groups, but customers define the rules and classify their own information."
  ],
  [
   30,
   "Which of the following are pillars of the AWS Well-Architected Framework? (Choose two.)",
   [
    "Availability",
    "Reliability",
    "Scalability",
    "Responsive design",
    "Operational excellence"
   ],
   "BE",
   "Reliability addresses recovery from failures. Operational excellence covers running and improving workloads."
  ],
  [
   31,
   "Which AWS service or feature is used to send both text and email messages from distributed applications?",
   [
    "Amazon Simple Notification Service (Amazon SNS)",
    "Amazon Simple Email Service (Amazon SES)",
    "Amazon CloudWatch alerts",
    "Amazon Simple Queue Service (Amazon SQS)"
   ],
   "A",
   "SNS publishes one message to multiple subscribers through channels including SMS and email."
  ],
  [
   32,
   "A user needs programmatic access to AWS resources through the AWS CLI or the AWS API. Which option will provide the user with the appropriate access?",
   [
    "Amazon Inspector",
    "Access keys",
    "SSH public keys",
    "AWS Key Management Service (AWS KMS) keys"
   ],
   "B",
   "Access keys sign API requests. Prefer temporary credentials with a session token where possible."
  ],
  [
   33,
   "A company runs thousands of simultaneous simulations using AWS Batch. Each simulation is stateless, is fault tolerant, and runs for up to 3 hours. Which pricing model enables the company to optimize costs and meet these requirements?",
   [
    "Reserved Instances",
    "Spot Instances",
    "On-Demand Instances",
    "Dedicated Instances"
   ],
   "B",
   "Stateless simulations can restart after interruption, making discounted spare capacity useful."
  ],
  [
   34,
   "What does the concept of agility mean in AWS Cloud computing? (Choose two.)",
   [
    "The speed at which AWS resources are implemented",
    "The speed at which AWS creates new AWS Regions",
    "The ability to experiment quickly",
    "The elimination of wasted capacity",
    "The low cost of entry into cloud computing"
   ],
   "AC",
   "Agility means provisioning quickly and trying ideas without waiting for hardware purchases."
  ],
  [
   35,
   "A company needs to block SQL injection attacks. Which AWS service or feature can meet this requirement?",
   [
    "AWS WAF",
    "AWS Shield",
    "Network ACLs",
    "Security groups"
   ],
   "A",
   "WAF inspects HTTP requests and can reject SQL injection patterns before they reach the application."
  ],
  [
   36,
   "Which AWS service or feature identifies whether an Amazon S3 bucket or an IAM role has been shared with an external entity?",
   [
    "AWS Service Catalog",
    "AWS Systems Manager",
    "AWS IAM Access Analyzer",
    "AWS Organizations"
   ],
   "C",
   "Access Analyzer evaluates policies to find resources shared outside a trusted account or organization."
  ],
  [
   37,
   "A cloud practitioner needs to obtain AWS compliance reports before migrating an environment to the AWS Cloud. How can these reports be generated?",
   [
    "Contact the AWS Compliance team.",
    "Download the reports from AWS Artifact.",
    "Open a case with AWS Support.",
    "Generate the reports with Amazon Macie."
   ],
   "B",
   "Artifact offers self-service downloads of AWS audit reports."
  ],
  [
   38,
   "An ecommerce company has migrated its IT infrastructure from an on-premises data center to the AWS Cloud. Which cost is the company's direct responsibility?",
   [
    "Cost of application software licenses",
    "Cost of the hardware infrastructure on AWS",
    "Cost of power for the AWS servers",
    "Cost of physical security for the AWS data center"
   ],
   "A",
   "Moving to AWS transfers infrastructure operation to AWS, while customers still cover their application licences."
  ],
  [
   39,
   "A company is setting up AWS Identity and Access Management (IAM) on an AWS account. Which recommendation complies with IAM security best practices?",
   [
    "Use the account root user access keys for administrative tasks.",
    "Grant broad permissions so that all company employees can access the resources they need.",
    "Turn on multi-factor authentication (MFA) for added security during the login process.",
    "Avoid rotating credentials to prevent issues in production applications."
   ],
   "C",
   "MFA adds a second verification factor if a password is compromised."
  ],
  [
   40,
   "Elasticity in the AWS Cloud refers to which of the following? (Choose two.)",
   [
    "How quickly an Amazon EC2 instance can be restarted",
    "The ability to rightsize resources as demand shifts",
    "The maximum amount of RAM an Amazon EC2 instance can use",
    "The pay-as-you-go billing model",
    "How easily resources can be procured when they are needed"
   ],
   "BE",
   "Elasticity lets capacity grow or shrink with demand and makes extra resources available quickly."
  ],
  [
   41,
   "Which service enables customers to audit API calls in their AWS accounts?",
   [
    "AWS CloudTrail",
    "AWS Trusted Advisor",
    "Amazon Inspector",
    "AWS X-Ray"
   ],
   "A",
   "CloudTrail records API activity, including the caller, action and time."
  ],
  [
   42,
   "What is a customer responsibility when using AWS Lambda according to the AWS shared responsibility model?",
   [
    "Managing the code within the Lambda function",
    "Confirming that the hardware is working in the data center",
    "Patching the operating system",
    "Shutting down Lambda functions when they are no longer in use"
   ],
   "A",
   "AWS manages the runtime infrastructure. The customer maintains the logic and dependencies of the function."
  ],
  [
   43,
   "A company wants to protect its AWS Cloud information, systems, and assets while performing risk assessment and mitigation tasks. Which pillar of the AWS Well-Architected Framework is supported by these goals?",
   [
    "Reliability",
    "Security",
    "Operational excellence",
    "Performance efficiency"
   ],
   "B",
   "Risk assessment and protection of workloads fall under the security pillar."
  ],
  [
   44,
   "Which AWS service can be used at no additional cost?",
   [
    "Amazon SageMaker",
    "AWS Config",
    "AWS Organizations",
    "Amazon CloudWatch"
   ],
   "C",
   "Organizations has no separate service fee. Resources in member accounts still incur normal charges."
  ],
  [
   45,
   "Which AWS Cloud Adoption Framework (AWS CAF) capability belongs to the people perspective?",
   [
    "Data architecture",
    "Event management",
    "Cloud fluency",
    "Strategic partnership"
   ],
   "C",
   "Cloud fluency develops the knowledge employees need to work effectively with cloud services."
  ],
  [
   46,
   "A company wants to make an upfront commitment for continued use of its production Amazon EC2 instances in exchange for a reduced overall cost. Which pricing options meet these requirements with the LOWEST cost? (Choose two.)",
   [
    "Spot Instances",
    "On-Demand Instances",
    "Reserved Instances",
    "Savings Plans",
    "Dedicated Hosts"
   ],
   "CD",
   "Both options discount predictable usage in exchange for a term commitment."
  ],
  [
   47,
   "A company wants to migrate its on-premises relational databases to the AWS Cloud. The company wants to use infrastructure as close to its current geographical location as possible. Which AWS service or resource should the company use to select its Amazon RDS deploymen area?",
   [
    "Amazon Connect",
    "AWS Wavelength",
    "AWS Regions",
    "AWS Direct Connect"
   ],
   "C",
   "Choosing a nearby Region places the RDS deployment close to the required geographic location."
  ],
  [
   48,
   "A company is exploring the use of the AWS Cloud, and needs to create a cost estimate for a project before the infrastructure is provisioned. Which AWS service or feature can be used to estimate costs before deployment?",
   [
    "AWS Free Tier",
    "AWS Pricing Calculator",
    "AWS Billing and Cost Management",
    "AWS Cost and Usage Report"
   ],
   "B",
   "Pricing Calculator estimates future charges from a proposed configuration before resources exist."
  ],
  [
   49,
   "A company is building an application that needs to deliver images and videos globally with minimal latency. Which approach can the company use to accomplish this in a cost effective manner?",
   [
    "Deliver the content through Amazon CloudFront.",
    "Store the content on Amazon S3 and enable S3 cross-region replication.",
    "Implement a VPN across multiple AWS Regions.",
    "Deliver the content through AWS PrivateLink."
   ],
   "A",
   "CloudFront caches media at edge locations to shorten the path to viewers."
  ],
  [
   50,
   "Which option is a benefit of the economies of scale based on the advantages of cloud computing?",
   [
    "The ability to trade variable expense for fixed expense",
    "Increased speed and agility",
    "Lower variable costs over fixed costs",
    "Increased operational costs across data centers"
   ],
   "C",
   "AWS spreads infrastructure costs across many customers, lowering the cost per unit."
  ],
  [
   51,
   "Which of the following is a software development framework that a company can use to define cloud resources as code and provision the resources through AWS CloudFormation?",
   [
    "AWS CLI",
    "AWS Developer Center",
    "AWS Cloud Development Kit (AWS CDK)",
    "AWS CodeStar"
   ],
   "C",
   "The CDK converts infrastructure defined in programming languages into CloudFormation templates."
  ],
  [
   52,
   "A company is developing an application that uses multiple AWS services. The application needs to use temporary, limited-privilege credentials for authentication with other AWS APIs. Which AWS service or feature should the company use to meet these authentication requirements?",
   [
    "Amazon API Gateway",
    "IAM users",
    "AWS Security Token Service (AWS STS)",
    "IAM instance profiles"
   ],
   "C",
   "STS issues short-lived credentials whose permissions can be limited by role and session policies."
  ],
  [
   53,
   "Which AWS service is a cloud security posture management (CSPM) service that aggregates alerts from various AWS services and partner products in a standardized format?",
   [
    "AWS Security Hub",
    "AWS Trusted Advisor",
    "Amazon EventBridge",
    "Amazon GuardDuty"
   ],
   "A",
   "Security Hub centralizes findings from AWS and partner tools in a common format."
  ],
  [
   54,
   "Which AWS service is always provided at no charge?",
   [
    "Amazon S3",
    "AWS Identity and Access Management (IAM)",
    "Elastic Load Balancers",
    "AWS WAF"
   ],
   "B",
   "IAM users, groups, roles and policies carry no separate IAM charge."
  ],
  [
   55,
   "To reduce costs, a company is planning to migrate a NoSQL database to AWS. Which AWS service is fully managed and can automatically scale throughput capacity to meet database workload demands?",
   [
    "Amazon Redshift",
    "Amazon Aurora",
    "Amazon DynamoDB",
    "Amazon RDS"
   ],
   "C",
   "DynamoDB can automatically adjust capacity or use on-demand throughput as traffic changes."
  ],
  [
   56,
   "A company is using Amazon DynamoDB. Which task is the company's responsibility, according to the AWS shared responsibility model?",
   [
    "Patch the operating system.",
    "Provision hosts.",
    "Manage database access permissions.",
    "Secure the operating system."
   ],
   "C",
   "Customers decide which identities may read and modify their DynamoDB tables."
  ],
  [
   57,
   "A company has a test AWS environment. A company is planning on testing an application within AWS. The application testing can be interrupted and does not need to run continuously. Which Amazon EC2 purchasing option will meet these requirements MOST cost-effeetively?",
   [
    "On-Demand Instances",
    "Dedicated Instances",
    "Spot Instances",
    "Reserved Instances"
   ],
   "C",
   "Interruptible tests can use discounted spare EC2 capacity and resume later."
  ],
  [
   58,
   "Which AWS service gives users the ability to discover and protect sensitive data that is stored in Amazon S3 buckets?",
   [
    "Amazon Macie",
    "Amazon Detective",
    "Amazon GuardDuty",
    "AWS IAM Access Analyzer"
   ],
   "A",
   "Macie inspects S3 objects for sensitive data such as personal identifiers."
  ],
  [
   59,
   "Which of the following services can be used to block network traffic to an instance? (Choose two.)",
   [
    "Security groups",
    "Amazon Virtual Private Cloud (Amazon VPC) flow logs",
    "Network ACLs",
    "Amazon CloudWatch",
    "AWS CloudTrail"
   ],
   "AC",
   "Security groups restrict allowed instance traffic. Network ACLs can explicitly deny traffic at subnet boundaries."
  ],
  [
   60,
   "Which AWS service can identify when an Amazon EC2 instance was terminated?",
   [
    "AWS Identity and Access Management (IAM)",
    "AWS CloudTrail",
    "AWS Compute Optimizer",
    "Amazon EventBridge"
   ],
   "B",
   "CloudTrail records TerminateInstances events with a timestamp and the calling identity."
  ],
  [
   61,
   "Which of the following is a fully managed MySQL-compatible database?",
   [
    "Amazon S3",
    "Amazon DynamoDB",
    "Amazon Redshift",
    "Amazon Aurora"
   ],
   "D",
   "Aurora offers a managed relational engine compatible with MySQL."
  ],
  [
   62,
   "Which AWS service supports a hybrid architecture that gives users the ability to extend AWS infrastructure, AWS services, APIs, and tools to data centers, co-location environments, or on- premises facilities?",
   [
    "AWS Snowmobile",
    "AWS Local Zones",
    "AWS Outposts",
    "AWS Fargate"
   ],
   "C",
   "Outposts places AWS-managed hardware in customer facilities and extends familiar AWS services there."
  ],
  [
   63,
   "Which AWS service can run a managed PostgreSQL database that provides online transaction processing (OLTP)?",
   [
    "Amazon DynamoDB",
    "Amazon Athena",
    "Amazon RDS",
    "Amazon EMR"
   ],
   "C",
   "RDS manages PostgreSQL instances suitable for transactional reads and writes."
  ],
  [
   64,
   "A company wants to provide managed Windows virtual desktops and applications to its remote employees over secure network connections. Which AWS services can the company use to meet these requirements? (Choose two.)",
   [
    "Amazon Connect",
    "Amazon AppStream 2.0",
    "Amazon WorkSpaces",
    "AWS Site-to-Site VPN",
    "Amazon Elastic Container Service (Amazon ECS)"
   ],
   "BC",
   "WorkSpaces provides virtual desktops and AppStream streams Windows applications."
  ],
  [
   65,
   "A company wants to monitor for misconfigured security groups that are allowing unrestricted access to specific ports. Which AWS service will meet this requirement?",
   [
    "AWS Trusted Advisor",
    "Amazon CloudWatch",
    "Amazon GuardDuty",
    "AWS Health Dashboard"
   ],
   "A",
   "Trusted Advisor checks for security groups that expose sensitive ports to unrestricted sources."
  ],
  [
   66,
   "Which AWS service is a key-value database that provides sub-millisecond latency on a large scale?",
   [
    "Amazon DynamoDB",
    "Amazon Aurora",
    "Amazon DocumentDB (with MongoDB compatibility)",
    "Amazon Neptune"
   ],
   "A",
   "DynamoDB stores key-value data at scale. For sub-millisecond cached reads, add DynamoDB Accelerator (DAX)."
  ],
  [
   67,
   "A company is deploying a machine learning (ML) research project that will require a lot of compute power over several months. The ML processing jobs do not need to run at specific times. Which Amazon EC2 instance purchasing option will meet these requirements at the lowest cost?",
   [
    "On-Demand Instances",
    "Spot Instances",
    "Reserved Instances",
    "Dedicated Instances"
   ],
   "B",
   "Flexible scheduling lets the team use discounted Spot capacity and retry interrupted processing."
  ],
  [
   68,
   "Which AWS services or features provide disaster recovery solutions for Amazon EC2 instances? (Choose two.)",
   [
    "EC2 Reserved Instances",
    "EC2 Amazon Machine Images (AMIs)",
    "Amazon Elastic Block Store (Amazon EBS) snapshots",
    "AWS Shield",
    "Amazon GuardDuty"
   ],
   "BC",
   "An AMI helps recreate a server and snapshots restore the contents of EBS volumes."
  ],
  [
   69,
   "Which AWS service provides command line access to AWS tools and resources directly from a web browser?",
   [
    "AWS CloudHSM",
    "AWS CloudShell",
    "Amazon WorkSpaces",
    "AWS Cloud Map"
   ],
   "B",
   "CloudShell provides an authenticated browser terminal with the AWS CLI installed."
  ],
  [
   70,
   "A network engineer needs to build a hybrid cloud architecture connecting on-premises networks to the AWS Cloud using AWS Direct Connect. The company has a few VPCs in a single AWS Region and expects to increase the number of VPCs to hundreds over time. Which AWS service or feature should the engineer use to simplify and scale this connectivity as the VPCs increase in number?",
   [
    "VPC endpoints",
    "AWS Transit Gateway",
    "Amazon Route 53",
    "AWS Secrets Manager"
   ],
   "B",
   "Transit Gateway connects many VPCs and on-premises networks through a central routing hub."
  ],
  [
   71,
   "A company wants to assess its operational readiness. It also wants to identify and mitigate any operational risks ahead of a new product launch. Which AWS Support plan offers guidance and support for this kind of event at no additional charge?",
   [
    "AWS Business Support",
    "AWS Basic Support",
    "AWS Developer Support",
    "AWS Enterprise Support"
   ],
   "D",
   "Among the plans listed, Enterprise includes proactive guidance for major launch events."
  ],
  [
   72,
   "A company wants to establish a schedule for rotating database user credentials. Which AWS service will support this requirement with the LEAST amount of operational overhead?",
   [
    "AWS Systems Manager",
    "AWS Secrets Manager",
    "AWS License Manager",
    "AWS Managed Services"
   ],
   "B",
   "Secrets Manager schedules and automates credential rotation for supported databases."
  ],
  [
   73,
   "Which AWS service or feature can be used to create a private connection between an on- premises workload and an AWS Cloud workload?",
   [
    "Amazon Route 53",
    "Amazon Macie",
    "AWS Direct Connect",
    "AWS PrivateLink"
   ],
   "C",
   "Direct Connect establishes dedicated connectivity between a local network and AWS."
  ],
  [
   74,
   "Which AWS service is used to provide encryption for Amazon EBS?",
   [
    "AWS Certificate Manager",
    "AWS Systems Manager",
    "AWS KMS",
    "AWS Config"
   ],
   "C",
   "EBS uses KMS keys to protect the data keys that encrypt volumes and snapshots."
  ],
  [
   75,
   "A company wants to manage its AWS Cloud resources through a web interface. Which AWS service will meet this requirement?",
   [
    "AWS Management Console",
    "AWS CLI",
    "AWS SDK",
    "AWS Cloud9"
   ],
   "A",
   "The Management Console provides browser-based controls for AWS resources."
  ],
  [
   76,
   "Which of the following are advantages of the AWS Cloud? (Choose two.)",
   [
    "Trade variable expenses for capital expenses",
    "High economies of scale",
    "Launch globally in minutes",
    "Focus on managing hardware infrastructure",
    "Overprovision to ensure capacity"
   ],
   "BC",
   "Shared infrastructure reduces unit costs and existing Regions let teams deploy globally in minutes."
  ],
  [
   77,
   "Which AWS Cloud benefit is shown by an architecture's ability to withstand failures with minimal downtime?",
   [
    "Agility",
    "Elasticity",
    "Scalability",
    "High availability"
   ],
   "D",
   "High availability keeps an application accessible when individual components fail."
  ],
  [
   78,
   "A developer needs to maintain a development environment infrastructure and a production environment infrastructure in a repeatable fashion. Which AWS service should the developer use to meet these requirements?",
   [
    "AWS Ground Station",
    "AWS Shield",
    "AWS loT Device Defender",
    "AWS CloudFormation"
   ],
   "D",
   "CloudFormation templates reproduce infrastructure consistently across development and production."
  ],
  [
   79,
   "Which task is the customer's responsibility, according to the AWS shared responsibility model?",
   [
    "Maintain the security of the AWS Cloud.",
    "Configure firewalls and networks.",
    "Patch the operating system of Amazon RDS instances.",
    "Implement physical and environmental controls."
   ],
   "B",
   "Customers configure access rules and network boundaries for their workloads."
  ],
  [
   80,
   "Which AWS service helps deliver highly available applications with fast failover for multi- Region and Multi-AZ architectures?",
   [
    "AWS WAF",
    "AWS Global Accelerator",
    "AWS Shield",
    "AWS Direct Connect"
   ],
   "B",
   "Global Accelerator directs traffic to healthy endpoints and can reroute across Regions after failure."
  ],
  [
   81,
   "A company has a set of ecommerce applications. The applications need to be able to send messages to each other. Which AWS service meets this requirement?",
   [
    "AWS Auto Scaling",
    "Elastic Load Balancing",
    "Amazon Simple Queue Service (Amazon SQS)",
    "Amazon Kinesis Data Streams"
   ],
   "C",
   "SQS queues messages until another application is ready to process them."
  ],
  [
   82,
   "What are the benefits of consolidated billing for AWS Cloud services? (Choose two.)",
   [
    "Volume discounts",
    "A minimal additional fee for use",
    "One bill for multiple accounts",
    "Installment payment options",
    "Custom cost and usage budget creation"
   ],
   "AC",
   "Organizations combines account charges and aggregates eligible usage for volume pricing."
  ],
  [
   83,
   "A user wants to review all Amazon S3 buckets with ACLs and S3 bucket policies in the S3 console. Which AWS service or resource will meet this requirement?",
   [
    "S3 Multi-Region Access Points",
    "S3 Storage Lens",
    "AWS IAM Identity Center (AWS Single Sign-On)",
    "Access Analyzer for S3"
   ],
   "D",
   "Access Analyzer for S3 evaluates bucket policies and ACLs for public or cross-account access."
  ],
  [
   84,
   "What is the best resource for a user to find compliance-related information and reports about AWS?",
   [
    "AWS Artifact",
    "AWS Marketplace",
    "Amazon Inspector",
    "AWS Support"
   ],
   "A",
   "Artifact is the central source for AWS compliance documentation and audit reports."
  ],
  [
   85,
   "Which AWS service enables companies to deploy an application close to end users?",
   [
    "Amazon CloudFront",
    "AWS Auto Scaling",
    "AWS AppSync",
    "Amazon Route 53"
   ],
   "A",
   "CloudFront serves content from edge locations near users and supports code at the edge."
  ],
  [
   86,
   "Which AWS service or feature improves network performance by sending traffic through the AWS worldwide network infrastructure?",
   [
    "Route table",
    "AWS Transit Gateway",
    "AWS Global Accelerator",
    "Amazon VPC"
   ],
   "C",
   "Global Accelerator moves traffic onto the AWS global network near the user."
  ],
  [
   87,
   "Which AWS service provides highly durable object storage?",
   [
    "Amazon S3",
    "Amazon Elastic File System (Amazon EFS)",
    "Amazon Elastic Block Store (Amazon EBS)",
    "Amazon FSx"
   ],
   "A",
   "S3 stores objects redundantly and is designed for high durability."
  ],
  [
   88,
   "Which responsibility belongs to AWS when a company hosts its databases on Amazon EC2 instances?",
   [
    "Database backups",
    "Database software patches",
    "Operating system patches",
    "Operating system installations"
   ],
   "C",
   "This choice applies only to the underlying host OS. Customers patch the EC2 guest OS and database. No choice fits if the question means the guest OS."
  ],
  [
   89,
   "Which of the following are advantages of moving to the AWS Cloud? (Choose two.)",
   [
    "The ability to turn over the responsibility for all security to AWS.",
    "The ability to use the pay-as-you-go model.",
    "The ability to have full control over the physical infrastructure.",
    "No longer having to guess what capacity will be required.",
    "No longer worrying about users access controls."
   ],
   "BD",
   "Metered billing and elastic capacity let teams adjust resources instead of buying for forecast peaks."
  ],
  [
   90,
   "Which AWS service is a hybrid cloud storage service that provides on-premises users access to virtually unlimited cloud storage?",
   [
    "AWS DataSync",
    "Amazon S3 Glacier",
    "AWS Storage Gateway",
    "Amazon Elastic Block Store (Amazon EBS)"
   ],
   "C",
   "Storage Gateway exposes familiar local storage interfaces backed by scalable AWS storage."
  ]
 ],
 [
  [
   1,
   "A company makes forecasts each quarter to decide how to optimize operations to meet expected demand. The company uses ML models to make these forecasts. An Al practitioner is writing a report about the trained ML models to provide transparency and explainability to company stakeholders. What should the Al practitioner include in the report to meet the transparency and explainability requirements?",
   [
    "Code for model training",
    "Partial dependence plots (PDPs)",
    "Sample data for training",
    "Model convergence tables"
   ],
   "B",
   "Partial dependence plots show how a feature affects the average prediction, making model behaviour easier to explain."
  ],
  [
   2,
   "A law firm wants to build an Al application by using large language models (LLMs). The application will read legal documents and extract key points from the documents. Which solution meets these requirements?",
   [
    "Build an automatic named entity recognition system.",
    "Create a recommendation engine.",
    "Develop a summarization chatbot.",
    "Develop a multi-language translation system."
   ],
   "C",
   "Summarization condenses a long legal document into its main points. Entity recognition only identifies named items."
  ],
  [
   3,
   "A company wants to classify human genes into 20 categories based on gene characteristics. The company needs an ML algorithm to document how the inner mechanism of the model affects the output. Which ML algorithm meets these requirements?",
   [
    "Decision trees",
    "Linear regression",
    "Logistic regression",
    "Neural networks"
   ],
   "A",
   "A decision tree exposes the sequence of feature tests that leads to each predicted class."
  ],
  [
   4,
   "A company has built an image classification model to predict plant diseases from photos of plant leaves. The company wants to evaluate how many images the model classified correctly. Which evaluation metric should the company use to measure the model's performance?",
   [
    "R-squared score",
    "Accuracy",
    "Root mean squared error (RMSE)",
    "Learning rate"
   ],
   "B",
   "Accuracy counts the fraction of images assigned the correct class. RMSE measures numerical error."
  ],
  [
   5,
   "A company is using a pre-trained large language model (LLM) to build a chatbot for product recommendations. The company needs the LLM outputs to be short and written in a specific language. Which solution will align the LLM response quality with the company's expectations?",
   [
    "Adjust the prompt.",
    "Choose an LLM of a different size.",
    "Increase the temperature.",
    "Increase the Top K value."
   ],
   "A",
   "Changing the instructions and examples directly guides the model toward the desired response."
  ],
  [
   6,
   "A company uses Amazon SageMaker for its ML pipeline in a production environment. The company has large input data sizes up to 1 GB and processing times up to 1 hour. The company needs near real-time latency. Which SageMaker inference option meets these requirements?",
   [
    "Real-time inference",
    "Serverless inference",
    "Asynchronous inference",
    "Batch transform"
   ],
   "C",
   "Asynchronous inference queues large payloads and handles processing times up to an hour."
  ],
  [
   7,
   "A company is using domain-specific models. The company wants to avoid creating new models from the beginning. The company instead wants to adapt pre-trained models to create models for new, related tasks. Which ML strategy meets these requirements?",
   [
    "Increase the number of epochs.",
    "Use transfer learning.",
    "Decrease the number of epochs.",
    "Use unsupervised learning."
   ],
   "B",
   "Transfer learning reuses patterns learned by an existing model for a related task."
  ],
  [
   8,
   "A company is building a solution to generate images for protective eyewear. The solution must have high accuracy and must minimize the risk of incorrect annotations. Which solution will meet these requirements?",
   [
    "Human-in-the-loop validation by using Amazon SageMaker Ground Truth Plus",
    "Data augmentation by using an Amazon Bedrock knowledge base",
    "Image recognition by using Amazon Rekognition",
    "Data summarization by using Amazon QuickSight Q"
   ],
   "A",
   "Human reviewers can catch incorrect annotations before they enter the training set."
  ],
  [
   9,
   "A company wants to create a chatbot by using a foundation model (FM) on Amazon Bedrock. The FM needs to access encrypted data that is stored in an Amazon S3 bucket. The data is encrypted with Amazon S3 managed keys (SSE-S3). The FM encounters a failure when attempting to access the S3 bucket data. Which solution will meet these requirements?",
   [
    "Ensure that the role that Amazon Bedrock assumes has permission to decrypt data with the correct encryption key.",
    "Set the access permissions for the S3 buckets to allow public access to enable access over the internet.",
    "Use prompt engineering techniques to tell the model to look for information in Amazon S3.",
    "Ensure that the S3 data does not contain sensitive information"
   ],
   "A",
   "A is the closest role-related choice, but SSE-S3 decrypts automatically. The role needs permission to read the objects, not a separate KMS key grant."
  ],
  [
   10,
   "A company wants to use language models to create an application for inference on edge devices. The inference must have the lowest latency possible. Which solution will meet these requirements?",
   [
    "Deploy optimized small language models (SLMs) on edge devices.",
    "Deploy optimized large language models (LLMs) on edge devices.",
    "Incorporate a centralized small language model (SLM) API for asynchronous communication with edge devices.",
    "Incorporate a centralized large language model (LLM) API for asynchronous communication with edge deuices"
   ],
   "A",
   "A small local model avoids network round trips and fits limited edge hardware."
  ],
  [
   11,
   "A company wants to build an ML model by using Amazon SageMaker. The company needs to share and manage variables for model development across multiple teams. Which SageMaker feature meets these requirements?",
   [
    "Amazon SageMaker Feature Store",
    "Amazon SageMaker Data Wrangler",
    "Amazon SageMaker Clarify",
    "Amazon SageMaker Model Cards"
   ],
   "A",
   "Feature Store centrally manages reusable variables so teams can share consistent features."
  ],
  [
   12,
   "A company wants to use generative Al to increase developer productivity and software development. The company wants to use Amazon Q Developer. What can Amazon Q Developer do to help the company meet these requirements?",
   [
    "Create software snippets, reference trasking, and open source license tracking.",
    "Run an application without provisioning or managing servers.",
    "Enable voice commands for coding and providing natural language search.",
    "Convert audio files to text documents by using ML models"
   ],
   "A",
   "Q Developer suggests code and can identify references and associated open-source licences."
  ],
  [
   13,
   "A financial institution is using Amazon Bedrock to develop an Al application. The application is hosted in a VPC. To meet regulatory compliance standards, the VPC is not allowed access to any internet traffic. Which AWS service or feature will meet these requirements?",
   [
    "AWS PrivateLink",
    "Amazon Macie",
    "Amazon CloudFront",
    "Internet gateway"
   ],
   "A",
   "PrivateLink connects the VPC to Bedrock through private endpoints without public internet access."
  ],
  [
   14,
   "A company wants to develop an educational game where users answer questions such as the following: \"A jar contains six red, four green, and three yellow marbles. What is the probability of choosing a green marble from the jar?\" Which solution meets these requirements with the LEAST operational overhead?",
   [
    "Use supervised learning to create a regression model that will predict probability.",
    "Use reinforcement learning to train a model to return the probability.",
    "Use code that will calculate probability by using simple rules and computations.",
    "Use unsupervised learning to create a model that will estimate probability density."
   ],
   "C",
   "A direct calculation gives 4 green marbles out of 13. No training or prediction is needed."
  ],
  [
   15,
   "Which metric measures the runtime efficiency of operating Al models?",
   [
    "Customer satisfaction score (CSAT)",
    "Training time for each epoch",
    "Average response time",
    "Number of training instances"
   ],
   "C",
   "Response time measures how long users wait during inference. Epoch duration measures training."
  ],
  [
   16,
   "A company is building a contact center application and wants to gain insights from customer conversations. The company wants to analyze and extract key information from the audio of the customer calls. Which solution meets these requirements?",
   [
    "Build a conversational chatbot by using Amazon Lex.",
    "Transcribe call recordings by using Amazon Transcribe.",
    "Extract information from call recordings by using Amazon SageMaker Model Monitor.",
    "Create classification labels by using Amazon Comprehend."
   ],
   "B",
   "Transcribe turns call audio into searchable text and supports call analytics."
  ],
  [
   17,
   "A company has petabytes of unlabeled customer data to use for an advertisement campaign. The company wants to classify its customers into tiers to advertise and promote the company's products. Which methodology should the company use to meet these requirements?",
   [
    "Supervised learning",
    "Unsupervised learning",
    "Reinforcement learning",
    "Reinforcement learning from human feedback (RLHF)"
   ],
   "B",
   "Unsupervised learning finds patterns without requiring target labels for each example."
  ],
  [
   18,
   "An Al practitioner wants to use a foundation model (FM) to design a search application. The search application must handle queries that have text and images. Which type of FM should the Al practitioner use to power the search application?",
   [
    "Multi-modal embedding model",
    "Text embedding model",
    "Multi-modal generation model",
    "Image generation model"
   ],
   "A",
   "Multimodal embeddings place text and images in a shared space for similarity searches."
  ],
  [
   19,
   "A company uses a foundation model (FM) from Amazon Bedrock for an Al search tool. The company wants to fine-tune the model to be more accurate by using the company's data. Which strategy will successfully fine-tune the model?",
   [
    "Provide labeled data with the prompt field and the completion field.",
    "Prepare the training dataset by creating a .txt file that contains multiple lines in .csv format.",
    "Purchase Provisioned Throughput for Amazon Bedrock.",
    "Train the model on journals and textbooks."
   ],
   "A",
   "Examples pairing inputs with desired outputs teach the model how to respond during supervised fine-tuning."
  ],
  [
   20,
   "A company wants to use Al to protect its application from threats. The Al solution needs to check if an IP address is from a suspicious source. Which solution meets these requirements?",
   [
    "Build a speech recognition system.",
    "Create a natural language processing (NLP) named entity recognition system.",
    "Develop an anomaly detection system.",
    "Create a fraud forecasting system."
   ],
   "C",
   "Anomaly detection flags unusual IP activity that differs from expected traffic patterns."
  ],
  [
   21,
   "Which feature of Amazon OpenSearch Service gives companies the ability to build vector database applications?",
   [
    "Integration with Amazon S3 for object storage",
    "Support for geospatial indexing and queries",
    "Scalable index management and nearest neighbor search capability",
    "Ability to perform real-time analysis on streaming data"
   ],
   "C",
   "Nearest-neighbour search finds vectors close to a query, and indexing keeps retrieval efficient at scale."
  ],
  [
   22,
   "Which option is a use case for generative Al models?",
   [
    "Improving network security by using intrusion detection systems",
    "Creating photorealistic images from text descriptions for digital marketing",
    "Enhancing database performance by using optimized indexing",
    "Analyzing financial data to forecast stock market trends"
   ],
   "B",
   "Creating a new image from a description generates content instead of predicting a category or value."
  ],
  [
   23,
   "A company wants to build a generative Al application by using Amazon Bedrock and needs to choose a foundation model (FM). The company wants to know how much information can fit into one prompt. Which consideration will inform the company's decision?",
   [
    "Temperature",
    "Context window",
    "Batch size",
    "Model size"
   ],
   "B",
   "The context window limits how many tokens a model can process together."
  ],
  [
   24,
   "A company wants to make a chatbot to help customers. The chatbot will help solve technical problems without human intervention. The company chose a foundation model (FM) for the chatbot. The chatbot needs to produce responses that adhere to company tone. Which solution meets these requirements?",
   [
    "Set a low limit on the number of tokens the FM can produce.",
    "Use batch inferencing to process detailed responses.",
    "Experiment and refine the prompt until the FM produces the desired responses.",
    "Define a higher number for the temperature parameter."
   ],
   "C",
   "Iterative prompting lets the team test tone, adjust instructions and compare the results."
  ],
  [
   25,
   "A company wants to use a large language model (LLM) on Amazon Bedrock for sentiment analysis. The company wants to classify the sentiment of text passages as positive or negative. Which prompt engineering strategy meets these requirements?",
   [
    "Provide examples of text passages with corresponding positive or negative labels in the prompt followed by the new text passage to be classified.",
    "Provide a detailed explanation of sentiment analysis and how LLMs work in the prompt.",
    "Provide the new text passage to be classified without any additional context or examples.",
    "Provide the new text passage with a few examples of unrelated tasks, such as text summarization or question answering."
   ],
   "A",
   "Labelled examples demonstrate the positive and negative classes before the model sees the new passage."
  ],
  [
   26,
   "A security company is using Amazon Bedrock to run foundation models (FMs). The company wants to ensure that only authorized users invoke the models. The company needs to identify any unauthorized access attempts to set appropriate AWS Identity and Access Management (IAM) policies and roles for future iterations of the FMs. Which AWS service should the company use to identify unauthorized users that are trying to access Amazon Bedrock?",
   [
    "AWS Audit Manager",
    "AWS CloudTrail",
    "Amazon Fraud Detector",
    "AWS Trusted Advisor"
   ],
   "B",
   "CloudTrail records the identity, time and action associated with AWS API requests."
  ],
  [
   27,
   "A company has developed an ML model for image classification. The company wants to deploy the model to production so that a web application can use the model. The company needs to implement a solution to host the model and serve predictions without managing any of the underlying infrastructure. Which solution will meet these requirements?",
   [
    "Use Amazon SageMaker Serverless Inference to deploy the model.",
    "Use Amazon CloudFront to deploy the model.",
    "Use Amazon API Gateway to host the model and serve predictions.",
    "Use AWS Batch to host the model and serve predictions"
   ],
   "A",
   "Serverless Inference hosts the model and scales compute without requiring server management."
  ],
  [
   28,
   "An Al company periodically evaluates its systems and processes with the help of independent software vendors (ISVs). The company needs to receive email message notifications when an ISV's compliance reports become available. Which AWS service can the company use to meet this requirement?",
   [
    "AWS Audit Manager",
    "AWS Artifact",
    "AWS Trusted Advisor",
    "AWS Data Exchange"
   ],
   "B",
   "Artifact supports notifications when third-party compliance reports become available."
  ],
  [
   29,
   "A company wants to use a large language model (LLM) to develop a conversational agent. The company needs to prevent the LLM from being manipulated with common prompt engineering techniques to perform undesirable actions or expose sensitive information. Which action will reduce these risks?",
   [
    "Create a prompt template that teaches the LLM to detect attack patterns.",
    "Increase the temperature parameter on invocation requests to the LLM.",
    "Avoid using LLMs that are not listed in Amazon SageMaker.",
    "Decrease the number of input tokens on invocations of the LLM."
   ],
   "A",
   "A template can help recognize attempts to override instructions. Enforce access controls outside the model as well."
  ],
  [
   30,
   "A company is using the Generative Al Security Scoping Matrix to assess security responsibilities for its solutions. The company has identified four different solution scopes based on the matrix. Which solution scope gives the company the MOST ownership of security responsibilities?",
   [
    "Using a third-party enterprise application that has embedded generative AI features.",
    "Building an application by using an existing third-party generative AI foundation model (FM).",
    "Refining an existing third-party generative Al foundation model (FM) by fine-tuning the model by using data specific to the business.",
    "Building and training a generative AI model from scratch by using specific data that a customer owns."
   ],
   "D",
   "Building from scratch gives the company responsibility for training data, model development, deployment and use."
  ],
  [
   31,
   "An Al practitioner has a database of animal photos. The Al practitioner wants to automatically identify and categorize the animals in the photos without manual human effort. Which strategy meets these requirements?",
   [
    "Object detection",
    "Anomaly detection",
    "Named entity recognition",
    "Inpainting"
   ],
   "A",
   "Object detection locates animals within an image and assigns a category to each detection."
  ],
  [
   32,
   "A company wants to create an application by using Amazon Bedrock. The company has a limited budget and prefers flexibility without long-term commitment. Which Amazon Bedrock pricing model meets these requirements?",
   [
    "On-Demand",
    "Model customization",
    "Provisioned Throughput",
    "Spot Instance"
   ],
   "A",
   "On-demand pricing charges for usage without a long-term capacity commitment."
  ],
  [
   33,
   "Which AWS service or feature can help an Al development team quickly deploy and consume a foundation model (FM) within the team's VPC?",
   [
    "Amazon Personalize",
    "Amazon SageMaker JumpStart",
    "PartyRock, an Amazon Bedrock Playground",
    "Amazon SageMaker endpoints"
   ],
   "B",
   "JumpStart supplies pretrained models and deployment workflows that support VPC configuration."
  ],
  [
   34,
   "How can companies use large language models (LLMs) securely on Amazon Bedrock?",
   [
    "Design clear and specific prompts. Configure AWS Identity and Access Management (IAM) roles and policies by using least privilege access.",
    "Enable AWS Audit Manager for automatic model evaluation jobs.",
    "Enable Amazon Bedrock automatic model evaluation jobs.",
    "Use Amazon CloudWatch Logs to make models explainable and to monitor for bias."
   ],
   "A",
   "Least-privilege IAM policies restrict which operations and resources the application can access."
  ],
  [
   35,
   "A company has terabytes of data in a database that the company can use for business analysis. The company wants to build an Al-based application that can build a SQL query from input text that employees provide. The employees have minimal experience with technology. Which solution meets these requirements?",
   [
    "Generative pre-trained transformers (GPT)",
    "Residual neural network",
    "Support vector machine",
    "WaveNet"
   ],
   "A",
   "A generative transformer can translate natural language into structured SQL statements."
  ],
  [
   36,
   "A company built a deep learning model for object detection and deployed the model to production. Which Al process occurs when the model analyzes a new image to identify objects?",
   [
    "Training",
    "Inference",
    "Model deployment",
    "Bias correction"
   ],
   "B",
   "Applying a trained model to a new image is inference."
  ],
  [
   37,
   "An Al practitioner is building a model to generate images of humans in various professions. The Al practitioner discovered that the input data is biased and that specific attributes affect the image generation and create bias in the model. Which technique will solve the problem?",
   [
    "Data augmentation for imbalanced classes",
    "Model monitoring for class distribution",
    "Retrieval Augmented Generation (RAG)",
    "Watermark detection for images"
   ],
   "A",
   "Augmenting underrepresented groups helps correct an imbalanced training distribution."
  ],
  [
   38,
   "A company is implementing the Amazon Titan foundation model (FM) by using Amazon Bedrock. The company needs to supplement the model by using relevant data from the company's private data sources. Which solution will meet this requirement?",
   [
    "Use a different FM.",
    "Choose a lower temperature value.",
    "Create an Amazon Bedrock knowledge base.",
    "Enable model invocation logging."
   ],
   "C",
   "A knowledge base retrieves relevant private content and supplies it to the model as context."
  ],
  [
   39,
   "A medical company is customizing a foundation model (FM) for diagnostic purposes. The company needs the model to be transparent and explainable to meet regulatory requirements. Which solution will meet these requirements?",
   [
    "Configure the security and compliance by using Amazon Inspector.",
    "Generate simple metrics, reports, and examples by using Amazon SageMaker Clarify.",
    "Encrypt and secure training data by using Amazon Macie.",
    "Gather more data. Use Amazon Rekognition to add custom labels to the data."
   ],
   "B",
   "Clarify provides feature attribution and bias reports that help explain model predictions."
  ],
  [
   40,
   "A company wants to deploy a conversational chatbot to answer customer questions. The chatbot is based on a fine-tuned Amazon SageMaker JumpStart model. The application must comply with multiple regulatory frameworks. Which capabilities can the company show compliance for? (Choose two.)",
   [
    "Auto scaling inference endpoints",
    "Threat detection",
    "Data protection",
    "Cost optimization",
    "Loosely coupled microservices."
   ],
   "BC",
   "Threat detection and data protection address security controls that regulatory assessments commonly examine."
  ],
  [
   41,
   "A company is training a foundation model (FM). The company wants to increase the accuracy of the model up to a specific acceptance level. Which solution will meet these requirements?",
   [
    "Decrease the batch size.",
    "Increase the epochs.",
    "Decrease the epochs.",
    "Increase the temperature parameter."
   ],
   "B",
   "More passes through training data can improve an undertrained model. Stop when validation performance stops improving."
  ],
  [
   42,
   "A company is building a large language model (LLM) question answering chatbot. The company wants to decrease the number of actions call center employees need to take to respond to customer questions. Which business objective should the company use to evaluate the effect of the LLM chatbot?",
   [
    "Website engagement rate",
    "Average call duration",
    "Corporate social responsibility",
    "Regulatory compliance."
   ],
   "B",
   "Shorter calls can indicate that employees spend less time finding answers. It is the closest available measure."
  ],
  [
   43,
   "Which functionality does Amazon SageMaker Clarify provide?",
   [
    "Integrates a Retrieval Augmented Generation (RAG) workflow",
    "Monitors the quality of ML models in production",
    "Documents critical details about ML models",
    "Identifies potential bias during data preparation"
   ],
   "D",
   "Clarify can calculate bias metrics before training and help explain predictions after training."
  ],
  [
   44,
   "A company is developing a new model to predict the prices of specific items. The model performed well on the training dataset. When the company deployed the model to production, the model's performance decreased significantly. What should the company do to mitigate this problem?",
   [
    "Reduce the volume of data that is used in training.",
    "Add hyperparameters to the model.",
    "Increase the volume of data that is used in training.",
    "Increase the model training time."
   ],
   "C",
   "Strong training results but poor production results suggest poor generalization. More representative examples can help."
  ],
  [
   45,
   "An ecommerce company wants to build a solution to determine customer sentiments based on written customer reviews of products. Which AWS services meet these requirements? (Choose two.)",
   [
    "Amazon Lex",
    "Amazon Comprehend",
    "Amazon Polly",
    "Amazon Bedrock",
    "Amazon Rekognition"
   ],
   "BD",
   "Comprehend offers sentiment analysis directly. Bedrock language models can classify sentiment from a prompt."
  ],
  [
   46,
   "A company wants to use large language models (LLMs) with Amazon Bedrock to develop a chat interface for the company's product manuals. The manuals are stored as PDF files. Which solution meets these requirements MOST cost-effectively?",
   [
    "Use prompt engineering to add one PDF file as context to the user prompt when the prompt is submitted to Amazon Bedrock.",
    "Use prompt engineering to add all the PDF files as context to the user prompt when the prompt is submitted to Amazon Bedrock.",
    "Use all the PDF documents to fine-tune a model with Amazon Bedrock. Use the fine- tuned model to process user prompts.",
    "Upload PDF documents to an Amazon Bedrock knowledge base. Use the knowledge base to provide context when users submit prompts to Amazon Bedrock."
   ],
   "D",
   "A knowledge base retrieves only the relevant manual passages, reducing repeated prompt tokens."
  ],
  [
   47,
   "A social media company wants to use a large language model (LLM) for content moderation. The company wants to evaluate the LLM outputs for bias and potential discrimination against specific groups or individuals. Which data source should the company use to evaluate the LLM outputs with the LEAST administrative effort?",
   [
    "User-generated content",
    "Moderation logs",
    "Content moderation guidelines",
    "Benchmark datasets"
   ],
   "D",
   "Prepared bias benchmarks provide comparison cases without requiring the team to label its own dataset."
  ],
  [
   48,
   "A company wants to use a pre-trained generative Al model to generate content for its marketing campaigns. The company needs to ensure that the generated content aligns with the company's brand voice and messaging requirements. Which solution meets these requirements?",
   [
    "Optimize the model's architecture and hyperparameters to improve the model's overall performance.",
    "Increase the model's complexity by adding more layers to the model's architecture.",
    "Create effective prompts that provide clear instructions and context to guide the model's generation.",
    "Select a large, diverse dataset to pre-train a new generative model."
   ],
   "C",
   "Clear instructions, sample language and context steer the output toward the brand voice."
  ],
  [
   49,
   "A loan company is building a generative Al-based solution to offer new applicants discounts based on specific business criteria. The company wants to build and use an Al model responsibly to minimize bias that could negatively affect some customers. Which actions should the company take to meet these requirements? (Choose two.)",
   [
    "Detect imbalances or disparities in the data.",
    "Ensure that the model runs frequently.",
    "Evaluate the model's behavior so that the company can provide transparency to stakeholders.",
    "Use the Recall-Oriented Understudy for Gisting Evaluation (ROUGE) technique to ensure that the model is 100% accurate.",
    "Ensure that the model's inference time is within the accepted limit"
   ],
   "AC",
   "Checking disparities identifies potential bias. Evaluating decisions helps explain their impact to stakeholders."
  ],
  [
   50,
   "A company is using an Amazon Bedrock base model to summarize documents for an internal use case. The company trained a custom model to improve the summarization quality. Which action must the company take to use the custom model through Amazon Bedrock?",
   [
    "Purchase Provisioned Throughput for the custom model.",
    "Deploy the custom model in an Amazon SageMaker endpoint for real-time inference.",
    "Register the model with the Amazon SageMaker Model Registry.",
    "Grant access to the custom model in Amazon Bedrock."
   ],
   "A",
   "Provisioned Throughput serves custom models that require dedicated capacity. Some newer models also support on-demand deployment."
  ],
  [
   51,
   "A company needs to choose a model from Amazon Bedrock to use internally. The company must identify a model that generates responses in a style that the company's employees prefer. What should the company do to meet these requirements?",
   [
    "Evaluate the models by using built-in prompt datasets.",
    "Evaluate the models by using a human workforce and custom prompt datasets.",
    "Use public model leaderboards to identify the model.",
    "Use the model InvocationLatency runtime metrics in Amazon CloudWatch when trying models .."
   ],
   "B",
   "Employees can evaluate tone and style on realistic prompts more directly than generic benchmarks can."
  ],
  [
   52,
   "A student at a university is copying content from generative Al to write essays. Which challenge of responsible generative Al does this scenario represent?",
   [
    "Toxicity",
    "Hallucinations",
    "Plagiarism",
    "Hallucinations"
   ],
   "C",
   "Presenting generated material as original work without attribution concerns authorship."
  ],
  [
   53,
   "A company needs to build its own large language model (LLM) based on only the company's private data. The company is concerned about the environmental effect of the training process. Which Amazon EC2 instance type has the LEAST environmental effect when training LLMs?",
   [
    "Amazon EC2 C series",
    "Amazon EC2 G series",
    "Amazon EC2 P series",
    "Amazon EC2 Trn series"
   ],
   "D",
   "Trainium accelerators are designed for efficient deep learning training and can reduce energy per training job."
  ],
  [
   54,
   "A company wants to build an interactive application for children that generates new stories based on classic stories. The company wants to use Amazon Bedrock and needs to ensure that the results and topics are appropriate for children. Which AWS service or feature will meet these requirements?",
   [
    "Amazon Rekognition",
    "Amazon Bedrock playgrounds",
    "Guardrails for Amazon Bedrock",
    "Agents for Amazon Bedrock"
   ],
   "C",
   "Guardrails can restrict topics and filter harmful content before children see it."
  ],
  [
   56,
   "A digital devices company wants to predict customer demand for memory hardware. The company does not have coding experience or knowledge of ML algorithms and needs to develop a data- driven predictive model. The company needs to perform analysis on internal data and external data. Which solution will meet these requirements?",
   [
    "Store the data in Amazon S3. Create ML models and demand forecast predictions by using Amazon SageMaker built-in algorithms that use the data from Amazon S3.",
    "Import the data into Amazon SageMaker Data Wrangler. Create ML models and demand forecast predictions by using SageMaker built-in algorithms.",
    "Import the data into Amazon SageMaker Data Wrangler. Build ML models and demand forecast predictions by using an Amazon Personalize Trending-Now recipe.",
    "Import the data into Amazon SageMaker Canvas. Build ML models and demand forecast predictions by selecting the values in the data from SageMaker Canvas"
   ],
   "D",
   "Canvas lets users import data and build forecasts through a visual interface without writing code."
  ],
  [
   57,
   "A company has installed a security camera. The company uses an ML model to evaluate the security camera footage for potential thefts. The company has discovered that the model disproportionately flags people who are members of a specific ethnic group. Which type of bias is affecting the model output?",
   [
    "Measurement bias",
    "Sampling bias",
    "Observer bias",
    "Confirmation bias."
   ],
   "B",
   "Sampling bias is plausible if the training population was unrepresentative. The observed disparity alone cannot establish its cause."
  ],
  [
   58,
   "A company is building a customer service chatbot. The company wants the chatbot to improve its responses by learning from past interactions and online resources. Which Al learning strategy provides this self-improvement capability?",
   [
    "Supervised learning with a manually curated dataset of good responses and bad responses",
    "Reinforcement learning with rewards for positive customer feedback",
    "Unsupervised learning to find clusters of similar customer inquiries",
    "Supervised learning with a continuously updated FAQ database."
   ],
   "B",
   "Positive feedback supplies a reward that encourages responses users prefer."
  ],
  [
   59,
   "An Al practitioner has built a deep learning model to classify the types of materials in images. The Al practitioner now wants to measure the model performance. Which metric will help the Al practitioner evaluate the performance of the model?",
   [
    "Confusion matrix",
    "Correlation matrix",
    "R2 score",
    "Mean squared error (MSE"
   ],
   "A",
   "A confusion matrix compares actual and predicted classes and shows which materials are confused."
  ],
  [
   60,
   "A company has built a chatbot that can respond to natural language questions with images. The company wants to ensure that the chatbot does not return inappropriate or unwanted images. Which solution will meet these requirements?",
   [
    "Implement moderation APIs.",
    "Retrain the model with a general public dataset.",
    "Perform model validation.",
    "Automate user feedback integration."
   ],
   "A",
   "Moderation APIs flag unsuitable images so the application can filter them before display."
  ],
  [
   61,
   "An Al practitioner is using an Amazon Bedrock base model to summarize session chats from the customer service department. The Al practitioner wants to store invocation logs to monitor model input and output data. Which strategy should the Al practitioner use?",
   [
    "Configure AWS CloudTrail as the logs destination for the model.",
    "Enable invocation logging in Amazon Bedrock.",
    "Configure AWS Audit Manager as the logs destination for the model.",
    "Configure model invocation logging in Amazon EventBridge."
   ],
   "B",
   "Bedrock invocation logging captures model inputs and outputs for supported requests."
  ],
  [
   62,
   "A company is building an ML model to analyze archived data. The company must perform inference on large datasets that are multiple GBs in size. The company does not need to access the model predictions immediately. Which Amazon SageMaker inference option will meet these requirements?",
   [
    "Batch transform",
    "Real-time inference",
    "Serverless inference",
    "Asynchronous inference"
   ],
   "A",
   "Batch transform processes large offline datasets without maintaining a live endpoint."
  ],
  [
   63,
   "Which term describes the numerical representations of real-world objects and concepts that Al and natural language processing (NLP) models use to improve understanding of textual information?",
   [
    "Embeddings",
    "Tokens",
    "Models",
    "Binaries"
   ],
   "A",
   "Embeddings encode semantic relationships as numerical vectors. Tokens are the units being represented."
  ],
  [
   64,
   "A research company implemented a chatbot by using a foundation model (FM) from Amazon Bedrock. The chatbot searches for answers to questions from a large database of research papers. After multiple prompt engineering attempts, the company notices that the FM is performing poorly because of the complex scientific terms in the research papers. How can the company improve the performance of the chatbot?",
   [
    "Use few-shot prompting to define how the FM can answer the questions.",
    "Use domain adaptation fine-tuning to adapt the FM to complex scientific terms.",
    "Change the FM inference parameters.",
    "Clean the research paper data to remove complex scientific terms."
   ],
   "B",
   "Domain-specific fine-tuning teaches the model specialized vocabulary used in research papers."
  ],
  [
   65,
   "A company wants to use a large language model (LLM) on Amazon Bedrock for sentiment analysis. The company needs the LLM to produce more consistent responses to the same input prompt. Which adjustment to an inference parameter should the company make to meet these requirements?",
   [
    "Decrease the temperature value.",
    "Increase the temperature value.",
    "Decrease the length of output tokens.",
    "Increase the maximum generation length .."
   ],
   "A",
   "Lower temperature makes higher-probability outputs more likely, reducing variation across repeated requests."
  ],
  [
   66,
   "A company wants to develop a large language model (LLM) application by using Amazon Bedrock and customer data that is uploaded to Amazon S3. The company's security policy states that each team can access data for only the team's own customers. Which solution will meet these requirements?",
   [
    "Create an Amazon Bedrock custom service role for each team that has access to only the team's customer data.",
    "Create a custom service role that has Amazon S3 access. Ask teams to specify the customer name on each Amazon Bedrock request.",
    "Redact personal data in Amazon S3. Update the S3 bucket policy to allow team access to customer data.",
    "Create one Amazon Bedrock role that has full Amazon S3 access. Create IAM roles for each team that have access to only each team's customer folders ..."
   ],
   "A",
   "A separate restricted role enforces access to each team’s own data even if a request names another customer."
  ],
  [
   67,
   "A medical company deployed a disease detection model on Amazon Bedrock. To comply with privacy policies, the company wants to prevent the model from including personal patient information in its responses. The company also wants to receive notification when policy violations occur. Which solution meets these requirements?",
   [
    "Use Amazon Macie to scan the model's output for sensitive data and set up alerts for potential violations.",
    "Configure AWS CloudTrail to monitor the model's responses and create alerts for any detected personal information.",
    "Use Guardrails for Amazon Bedrock to filter content. Set up Amazon CloudWatch alarms for notification of policy violations.",
    "Implement Amazon SageMaker Model Monitor to detect data drift and receive alerts when model quality degrades."
   ],
   "C",
   "Bedrock Guardrails filters sensitive information from responses. CloudWatch alarms can notify the team about policy violations. Model Monitor checks drift instead."
  ],
  [
   68,
   "A company manually reviews all submitted resumes in PDF format. As the company grows, the company expects the volume of resumes to exceed the company's review capacity. The company needs an automated system to convert the PDF resumes into plain text format for additional processing. Which AWS service meets this requirement?",
   [
    "Amazon Textract",
    "Amazon Personalize",
    "Amazon Lex",
    "Amazon Transcribe"
   ],
   "A",
   "Textract extracts text and structured fields from scanned documents and PDFs."
  ],
  [
   69,
   "An education provider is building a question and answer application that uses a generative Al model to explain complex concepts. The education provider wants to automatically change the style of the model response depending on who is asking the question. The education provider will give the model the age range of the user who has asked the question. Which solution meets these requirements with the LEAST implementation effort?",
   [
    "Fine-tune the model by using additional training data that is representative of the various age ranges that the application will support.",
    "Add a role description to the prompt context that instructs the model of the age range that the response should target.",
    "Use chain-of-thought reasoning to deduce the correct style and complexity for a response suitable for that user.",
    "Summarize the response text depending on the age of the user so that younger user receive shorter responses."
   ],
   "B",
   "A role description can set the reading level and tone dynamically without retraining."
  ],
  [
   70,
   "Which strategy evaluates the accuracy of a foundation model (FM) that is used in image classification tasks?",
   [
    "Calculate the total cost of resources used by the model.",
    "Measure the model's accuracy against a predefined benchmark dataset.",
    "Count the number of layers in the neural network.",
    "Assess the color accuracy of images processed by the model."
   ],
   "B",
   "A labelled benchmark lets the team compare predictions against known correct classes."
  ],
  [
   71,
   "An accounting firm wants to implement a large language model (LLM) to automate document processing. The firm must proceed responsibly to avoid potential harms. What should the firm do when developing and deploying the LLM? (Choose two.)",
   [
    "Include fairness metrics for model evaluation.",
    "Adjust the temperature parameter of the model.",
    "Modify the training data to mitigate bias.",
    "Avoid overfitting on the training data.",
    "Apply prompt engineering techniques."
   ],
   "AC",
   "Fairness metrics reveal differences between groups. Revising training data helps address their causes."
  ],
  [
   72,
   "A company is building an ML model. The company collected new data and analyzed the data by creating a correlation matrix, calculating statistics, and visualizing the data. Which stage of the ML pipeline is the company currently in?",
   [
    "Data pre-processing",
    "Feature engineering",
    "Exploratory data analysis",
    "Hyperparameter tuning"
   ],
   "C",
   "Visualizations, correlations and summary statistics are used to explore data before modelling."
  ],
  [
   73,
   "A company has documents that are missing some words because of a database error. The company wants to build an ML model that can suggest potential words to fill in the missing text. Which type of model meets this requirement?",
   [
    "Topic modeling",
    "Clustering models",
    "Prescriptive ML models",
    "BERT-based models"
   ],
   "D",
   "BERT uses surrounding context on both sides of a missing word to predict it."
  ],
  [
   74,
   "A company wants to display the total sales for its top-selling products across various retail locations in the past 12 months. Which AWS solution should the company use to automate the generation of graphs?",
   [
    "Amazon Q in Amazon EC2",
    "Amazon Q Developer",
    "Amazon Q in Amazon QuickSight",
    "Amazon Q in AWS Chatbot"
   ],
   "C",
   "QuickSight can turn a natural-language request into a visualization of sales data."
  ],
  [
   75,
   "A company is building a chatbot to improve user experience. The company is using a large language model (LLM) from Amazon Bedrock for intent detection. The company wants to use few- shot learning to improve intent detection accuracy. Which additional data does the company need to meet these requirements?",
   [
    "Pairs of chatbot responses and correct user intents",
    "Pairs of user messages and correct chatbot responses",
    "Pairs of user messages and correct user intents",
    "Pairs of user intents and correct chatbot responses"
   ],
   "C",
   "Few-shot intent detection requires examples mapping each user message to its intended label."
  ],
  [
   76,
   "A company is using few-shot prompting on a base model that is hosted on Amazon Bedrock. The model currently uses 10 examples in the prompt. The model is invoked once daily and is performing well. The company wants to lower the monthly cost. Which solution will meet these requirements?",
   [
    "Customize the model by using fine-tuning.",
    "Decrease the number of tokens in the prompt.",
    "Increase the number of tokens in the prompt.",
    "Use Provisioned Throughput."
   ],
   "B",
   "Fewer input tokens reduce per-request cost without buying dedicated capacity for a daily call."
  ],
  [
   77,
   "An Al practitioner is using a large language model (LLM) to create content for marketing campaigns. The generated content sounds plausible and factual but is incorrect. Which problem is the LLM having?",
   [
    "Data leakage",
    "Hallucination",
    "Overfitting",
    "Underfitting"
   ],
   "B",
   "A plausible but factually incorrect generated answer is a hallucination."
  ],
  [
   78,
   "An Al practitioner trained a custom model on Amazon Bedrock by using a training dataset that contains confidential data. The Al practitioner wants to ensure that the custom model does not generate inference responses based on confidential data. How should the Al practitioner prevent responses based on confidential data?",
   [
    "Delete the custom model. Remove the confidential data from the training dataset. Retrain the custom model.",
    "Mask the confidential data in the inference responses by using dynamic data masking.",
    "Encrypt the confidential data in the inference responses by using Amazon SageMaker.",
    "Encrypt the confidential data in the custom model by using AWS Key Management Service (AWS KMS)."
   ],
   "A",
   "Removing confidential examples before retraining addresses what the model learned. Encryption alone cannot prevent recall."
  ],
  [
   79,
   "A company has built a solution by using generative Al. The solution uses large language models (LLMs) to translate training manuals from English into other languages. The company wants to evaluate the accuracy of the solution by examining the text generated for the manuals. Which model evaluation strategy meets these requirements?",
   [
    "Bilingual Evaluation Understudy (BLEU)",
    "Root mean squared error (RMSE)",
    "Recall-Oriented Understudy for Gisting Evaluation (ROUGE)",
    "Fi score"
   ],
   "A",
   "BLEU compares translated wording with reference translations through matching word sequences."
  ],
  [
   80,
   "A large retailer receives thousands of customer support inquiries about products every day. The customer support inquiries need to be processed and responded to quickly. The company wants to implement Agents for Amazon Bedrock. What are the key benefits of using Amazon Bedrock agents that could help this retailer?",
   [
    "Generation of custom foundation models (FMs) to predict customer needs",
    "Automation of repetitive tasks and orchestration of complex workflows",
    "Automatically calling multiple foundation models (FMs) and consolidating the results",
    "Selecting the foundation model (FM) based on predefined criteria and metrics"
   ],
   "B",
   "Agents coordinate tools and actions to complete routine requests across multiple systems."
  ],
  [
   81,
   "Which option is a benefit of ongoing pre-training when fine-tuning a foundation model (FM)?",
   [
    "Helps decrease the model's complexity",
    "Improves model performance over time",
    "Decreases the training time requirement",
    "Optimizes model inference time"
   ],
   "B",
   "Further pre-training exposes the model to new information and can improve domain performance."
  ],
  [
   82,
   "What are tokens in the context of generative Al models?",
   [
    "Tokens are the basic units of input and output that a generative Al model operates on, representing words, subwords, or other linguistic units.",
    "Tokens are the mathematical representations of words or concepts used in generative AI models.",
    "Tokens are the pre-trained weights of a generative AI model that are fine-tuned for specific tasks.",
    "Tokens are the specific prompts or instructions given to a generative Al model to generate output"
   ],
   "A",
   "Tokens are the text fragments a model reads and generates, including words or parts of words."
  ],
  [
   83,
   "A company wants to assess the costs that are associated with using a large language model (LLM) to generate inferences. The company wants to use Amazon Bedrock to build generative Al applications. Which factor will drive the inference costs?",
   [
    "Number of tokens consumed",
    "Temperature value",
    "Amount of data used to train the LLM",
    "Total training time"
   ],
   "A",
   "Token-based inference charges depend on the number of input and output tokens processed."
  ],
  [
   84,
   "A company is using Amazon SageMaker Studio notebooks to build and train ML models. The company stores the data in an Amazon S3 bucket. The company needs to manage the flow of data from Amazon S3 to SageMaker Studio notebooks. Which solution will meet this requirement?",
   [
    "Use Amazon Inspector to monitor SageMaker Studio.",
    "Use Amazon Macie to monitor SageMaker Studio.",
    "Configure SageMaker to use a VPC with an S3 endpoint.",
    "Configure SageMaker to use S3 Glacier Deep Archive"
   ],
   "C",
   "An S3 VPC endpoint provides a private path and endpoint policies for controlling notebook traffic."
  ],
  [
   85,
   "A company has a foundation model (FM) that was customized by using Amazon Bedrock to answer customer queries about products. The company wants to validate the model's responses to new types of queries. The company needs to upload a new dataset that Amazon Bedrock can use for validation. Which AWS service meets these requirements?",
   [
    "Amazon S3",
    "Amazon Elastic Block Store (Amazon EBS)",
    "Amazon Elastic File System (Amazon EFS)",
    "AWS Snowcone"
   ],
   "A",
   "Bedrock can read validation datasets from S3 using an authorized service role."
  ],
  [
   86,
   "Which prompting attack directly exposes the configured behavior of a large language model (LLM)?",
   [
    "Prompted persona switches",
    "Exploiting friendliness and trust",
    "Ignoring the prompt template",
    "Extracting the prompt template"
   ],
   "D",
   "Extracting a template reveals the instructions that configure the model’s behaviour."
  ],
  [
   87,
   "A company wants to use Amazon Bedrock. The company needs to review which security aspects the company is responsible for when using Amazon Bedrock. Which security aspect will the company be responsible for?",
   [
    "Patching and updating the versions of Amazon Bedrock",
    "Protecting the infrastructure that hosts Amazon Bedrock",
    "Securing the company's data in transit and at rest",
    "Provisioning Amazon Bedrock within the company network"
   ],
   "C",
   "Customers control how their data is protected and accessed. AWS manages the underlying service infrastructure."
  ],
  [
   88,
   "A social media company wants to use a large language model (LLM) to summarize messages. The company has chosen a few LLMs that are available on Amazon SageMaker JumpStart. The company wants to compare the generated output toxicity of these models. Which strategy gives the company the ability to evaluate the LLMs with the LEAST operational overhead?",
   [
    "Crowd-sourced evaluation",
    "Automatic model evaluation",
    "Model evaluation with human workers",
    "Reinforcement learning from human feedback (RLHF)"
   ],
   "B",
   "Automated toxicity evaluation scores many model outputs consistently without organizing human reviewers."
  ],
  [
   89,
   "A company is testing the security of a foundation model (FM). During testing, the company wants to get around the safety features and make harmful content. Which security technique is this an example of?",
   [
    "Fuzzing training data to find vulnerabilities",
    "Denial of service (DoS)",
    "Penetration testing with authorization",
    "Jailbreak"
   ],
   "D",
   "Attempting to get a model to disregard its safety constraints is called jailbreaking."
  ],
  [
   90,
   "A company needs to use Amazon SageMaker for model training and inference. The company must comply with regulatory requirements to run SageMaker jobs in an isolated environment without internet access. Which solution will meet these requirements?",
   [
    "Run SageMaker training and inference by using SageMaker Experiments.",
    "Run SageMaker training and Inference by using network Isolation.",
    "Encrypt the data at rest by using encryption for SageMaker geospatial capabilities.",
    "Associate appropriate AWS Identity and Access Management (IAM) roles with the SageMaker jobs."
   ],
   "B",
   "Network isolation prevents model containers from making outbound network calls."
  ],
  [
   91,
   "An ML research team develops custom ML models. The model artifacts are shared with other teams for integration into products and services. The ML team retains the model training code and data. The ML team wants to build a mechanism that the ML team can use to audit models. Which solution should the ML team use when publishing the custom ML models?",
   [
    "Create documents with the relevant information. Store the documents in Amazon S3.",
    "Use AWS AI Service Cards for transparency and understanding models.",
    "Create Amazon SageMaker Model Cards with intended uses and training and inference details.",
    "Create model training scripts. Commit the model training scripts to a Git repository."
   ],
   "C",
   "Model Cards collect intended uses, training details, limitations and evaluation results in one record."
  ],
  [
   92,
   "A software company builds tools for customers. The company wants to use Al to increase software development productivity. Which solution will meet these requirements?",
   [
    "Use a binary classification model to generate code reviews.",
    "Install code recommendation software in the company's developer tools",
    "Install a code forecasting tool to predict potential code issues.",
    "Use a natural language processing (NLP) tool to generate code."
   ],
   "B",
   "Suggestions integrated into development tools reduce repetitive coding and context switching."
  ],
  [
   93,
   "A retail store wants to predict the demand for a specific product for the next few weeks by using the Amazon SageMaker DeepAR forecasting algorithm. Which type of data will meet this requirement?",
   [
    "Text data",
    "Image data",
    "Time series data",
    "Binary data"
   ],
   "C",
   "Time series observations preserve trends and recurring seasonal demand patterns."
  ],
  [
   94,
   "A large retail bank wants to develop an ML system to help the risk management team decide on loan allocations for different demographics. What must the bank do to develop an unbiased ML model?",
   [
    "Reduce the size of the training dataset.",
    "Ensure that the ML model predictions are consistent with historical results.",
    "Create a different ML model for each demographic group.",
    "Measure class imbalance on the training dataset. Adapt the training process accordingly"
   ],
   "D",
   "Measuring class imbalance exposes underrepresentation and guides changes to sampling or training."
  ],
  [
   95,
   "Which prompting technique can protect against prompt injection attacks?",
   [
    "Adversarial prompting",
    "Zero-shot prompting",
    "Least-to-most prompting",
    "Chain-of-thought prompting"
   ],
   "A",
   "Adversarial prompts test how a system handles malicious instructions and reveal where additional controls are needed."
  ],
  [
   96,
   "A company has fine-tuned a large language model (LLM) to answer questions for a help desk. The company wants to determine if the fine-tuning has enhanced the model's accuracy. Which metric should the company use for the evaluation?",
   [
    "Precision",
    "Time to first token",
    "F1 score",
    "Word error rate"
   ],
   "C",
   "F1 balances precision and recall. In question answering it can compare predicted and reference answer tokens."
  ],
  [
   97,
   "A company is using Retrieval Augmented Generation (RAG) with Amazon Bedrock and Stable Diffusion to generate product images based on text descriptions. The results are often random and lack specific details. The company wants to increase the specificity of the generated images. Which solution meets these requirements?",
   [
    "Increase the number of generation steps.",
    "Use the MASK_IMAGE_BLACK mask source option.",
    "Increase the classifier-free guidance (CFG) scale.",
    "Increase the prompt strength."
   ],
   "C",
   "A higher CFG scale makes diffusion follow the text description more closely."
  ],
  [
   98,
   "A company wants to implement a large language model (LLM) based chatbot to provide customer service agents with real-time contextual responses to customers' inquiries. The company will use the company's policies as the knowledge base. Which solution will meet these requirements MOST cost-effectively?",
   [
    "Retrain the LLM on the company policy data.",
    "Fine-tune the LLM on the company policy data.",
    "Implement Retrieval Augmented Generation (RAG) for in-context responses",
    "Use pre-training and data augmentation on the company policy data."
   ],
   "C",
   "Retrieval supplies current policy passages at query time without repeated fine-tuning."
  ],
  [
   99,
   "A company wants to create a new solution by using AWS Glue. The company has minimal programming experience with AWS Glue. Which AWS service can help the company use AWS Glue?",
   [
    "Amazon Q Developer",
    "AWS Config",
    "Amazon Personalize",
    "Amazon Comprehend"
   ],
   "A",
   "Q Developer helps generate and explain code for Glue data integration jobs."
  ],
  [
   100,
   "A company is developing a mobile ML app that uses a phone's camera to diagnose and treat insect bites. The company wants to train an image classification model by using a diverse dataset of insect bite photos from different genders, ethnicities, and geographic locations around the world. Which principle of responsible Al does the company demonstrate in this scenario?",
   [
    "Fairness",
    "Explainability",
    "Governance",
    "Transparency"
   ],
   "A",
   "Representing different populations helps reduce systematic differences in model performance."
  ],
  [
   101,
   "A company is developing an ML model to make loan approvals. The company must implement a solution to detect bias in the model. The company must also be able to explain the model's predictions. Which solution will meet these requirements?",
   [
    "Amazon SageMaker Clarify",
    "Amazon SageMaker Data Wrangler",
    "Amazon SageMaker Model Cards",
    "AWS AI Service Cards"
   ],
   "A",
   "Clarify supports both bias detection and explanations of individual predictions."
  ],
  [
   102,
   "A company has developed a generative text summarization model by using Amazon Bedrock. The company will use Amazon Bedrock automatic model evaluation capabilities. Which metric should the company use to evaluate the accuracy of the model?",
   [
    "Area Under the ROC Curve (AUC) score",
    "F1 score",
    "BERTScore",
    "Real world knowledge (RWK) score"
   ],
   "C",
   "BERTScore compares contextual embeddings so summaries can receive credit for similar meanings expressed in different words."
  ],
  [
   103,
   "A media company with a very large archive of unlabeled images, text, audio, and video footage wishes to index its assets to allow rapid identification of relevant content by the Research team. The company wants to use machine learning to accelerate the efforts of its in-house researchers who have limited machine learning expertise. Which is the FASTEST route to index the assets?",
   [
    "Use Amazon Rekognition, Amazon Comprehend, and Amazon Transcribe to tag data into distinct categories/classes.",
    "Create a set of Amazon Mechanical Turk Human Intelligence Tasks to label all footage.",
    "Use Amazon Transcribe to convert speech to text. Use the Amazon SageMaker Neural Topic Model (NTM) and Object Detection algorithms to tag data into distinct categories/classes.",
    "Use the AWS Deep Learning AMI and Amazon EC2 GPU instances to create custom models for audio transcription and topic modeling, and use object detection to tag data into distinct categories/classes."
   ],
   "A",
   "These managed services label visual content, identify text information and transcribe speech without custom model development."
  ],
  [
   104,
   "A company is using custom models in Amazon Bedrock for a generative Al application. The company wants to use a company managed encryption key to encrypt the model artifacts that the model customization jobs create. Which AWS service meets these requirements?",
   [
    "AWS Key Management Service (AWS KMS)",
    "Amazon Inspector",
    "Amazon Macie",
    "AWS Secrets Manager"
   ],
   "A",
   "KMS manages customer-controlled encryption keys used to protect the model artifacts."
  ],
  [
   105,
   "A company wants to use large language models (LLMs) to produce code from natural language code comments. Which LLM feature meets these requirements?",
   [
    "Text summarization",
    "Text generation",
    "Text completion",
    "Text classification"
   ],
   "C",
   "Completing code after a comment is a specific form of text generation that continues the supplied context."
  ],
  [
   107,
   "A company notices that its foundation model (FM) generates images that are unrelated to the prompts. The company wants to modify the prompt techniques to decrease unrelated images. Which solution meets these requirements?",
   [
    "Use zero-shot prompts.",
    "Use negative prompts.",
    "Use positive prompts.",
    "Use ambiguous prompts."
   ],
   "B",
   "Negative prompts name elements the image generator should avoid."
  ],
  [
   108,
   "A company wants to use a large language model (LLM) to generate concise, feature-specific descriptions for the company's products. Which prompt engineering technique meets these requirements?",
   [
    "Create one prompt that covers all products. Edit the responses to make the responses more specific, concise, and tailored to each product.",
    "Create prompts for each product category that highlight the key features. Include the desired output format and length for each prompt response.",
    "Include a diverse range of product features in each prompt to generate creative and unique descriptions.",
    "Provide detailed, product-specific prompts to ensure precise and customized descriptions."
   ],
   "B",
   "Explicit length and format constraints keep output concise while category features guide content."
  ],
  [
   109,
   "A company is developing an ML model to predict customer churn. The model performs well on the training dataset but does not accurately predict churn for new data. Which solution will resolve this issue?",
   [
    "Decrease the regularization parameter to increase model complexity.",
    "Increase the regularization parameter to decrease model complexity.",
    "Add more features to the input data.",
    "Train the model for more epochs."
   ],
   "B",
   "Stronger regularization limits complexity and reduces overfitting to the training examples."
  ],
  [
   110,
   "A company is implementing intelligent agents to provide conversational search experiences for its customers. The company needs a database service that will support storage and queries of embeddings from a generative Al model as vectors in the database. Which AWS service will meet these requirements?",
   [
    "Amazon Athena",
    "Amazon Aurora PostgreSQL",
    "Amazon Redshift",
    "Amazon EMR"
   ],
   "B",
   "Aurora PostgreSQL supports the pgvector extension for storing embeddings and searching by similarity."
  ],
  [
   111,
   "A financial institution is building an Al solution to make loan approval decisions by using a foundation model (FM). For security and audit purposes, the company needs the Al solution's decisions to be explainable. Which factor relates to the explainability of the Al solution's decisions?",
   [
    "Model complexity",
    "Training time",
    "Number of hyperparameters",
    "Deployment time"
   ],
   "A",
   "Complex models generally involve more interactions and are harder to explain directly."
  ],
  [
   112,
   "A pharmaceutical company wants to analyze user reviews of new medications and provide a concise overview for each medication. Which solution meets these requirements?",
   [
    "Create a time-series forecasting model to analyze the medication reviews by using Amazon Personalize.",
    "Create medication review summaries by using Amazon Bedrock large language models (LLMs).",
    "Create a classification model that categorizes medications into different groups by using Amazon SageMaker.",
    "Create medication review summaries by using Amazon Rekognition."
   ],
   "B",
   "A Bedrock language model can condense many reviews into a short overview for each medication."
  ],
  [
   113,
   "A company wants to build a lead prioritization application for its employees to contact potential customers. The application must give employees the ability to view and adjust the weights assigned to different variables in the model based on domain knowledge and expertise. Which ML model type meets these requirements?",
   [
    "Logistic regression model",
    "Deep learning model built on principal components",
    "K-nearest neighbors (k-NN) model",
    "Neural network"
   ],
   "A",
   "Logistic regression exposes coefficients that express how individual variables influence the prediction."
  ],
  [
   114,
   "A company wants to build an ML application. Select and order the correct steps from the following list to develop a well-architected ML workload. Each step should be selected one time.",
   [
    "Deploy model",
    "Develop model",
    "Monitor model",
    "Define business goal and frame ML problem"
   ],
   "DBAC",
   "Define the goal first, build a model to meet it, deploy it for use and monitor real-world results.",
   [
    "Step 1",
    "Step 2",
    "Step 3",
    "Step 4"
   ]
  ],
  [
   115,
   "Which strategy will determine if a foundation model (FM) effectively meets business objectives?",
   [
    "Evaluate the model's performance on benchmark datasets.",
    "Analyze the model's architecture and hyperparameters.",
    "Assess the model's alignment with specific use cases.",
    "Measure the computational resources required for model deployment"
   ],
   "C",
   "Testing the intended use cases connects model outputs to business objectives."
  ],
  [
   116,
   "A company needs to train an ML model to classify images of different types of animals. The company has a large dataset of labeled images and will not label more data. Which type of learning should the company use to train the model?",
   [
    "Supervised learning",
    "Unsupervised learning",
    "Reinforcement learning"
   ],
   "A",
   "The labelled examples already supply the correct animal classes for supervised training."
  ],
  [
   117,
   "Which phase of the ML lifecycle determines compliance and regulatory requirements?",
   [
    "Feature engineering",
    "Model training",
    "Data collection",
    "Business goal identification"
   ],
   "D",
   "Compliance requirements shape project scope and should be identified before collecting data."
  ],
  [
   118,
   "A food service company wants to develop an ML model to help decrease daily food waste and increase sales revenue. The company needs to continuously improve the model's accuracy. Which solution meets these requirements?",
   [
    "Use Amazon SageMaker and iterate with newer data.",
    "Use Amazon Personalize and iterate with historical data.",
    "Use Amazon CloudWatch to analyze customer orders.",
    "Use Amazon Rekognition to optimize the model."
   ],
   "A",
   "Retraining and evaluating with recent data helps the model follow changing sales and waste patterns."
  ],
  [
   119,
   "A company has developed an ML model to predict real estate sale prices. The company wants to deploy the model to make predictions without managing servers or infrastructure. Which solution meets these requirements?",
   [
    "Deploy the model on an Amazon EC2 instance.",
    "Deploy the model on an Amazon Elastic Kubernetes Service (Amazon EKS) cluster.",
    "Deploy the model by using Amazon CloudFront with an Amazon S3 integration.",
    "Deploy the model by using an Amazon SageMaker endpoint."
   ],
   "D",
   "A managed SageMaker endpoint serves predictions while AWS handles the hosting infrastructure."
  ],
  [
   120,
   "A company wants to develop an Al application to help its employees check open customer claims, identify details for a specific claim, and access documents for a claim. Which solution meets these requirements?",
   [
    "Use Agents for Amazon Bedrock with Amazon Fraud Detector to build the application.",
    "Use Agents for Amazon Bedrock with Amazon Bedrock knowledge bases to build the application.",
    "Use Amazon Personalize with Amazon Bedrock knowledge bases to build the application.",
    "Use Amazon SageMaker to build the application by training a new ML model."
   ],
   "B",
   "Agents coordinate claim-related actions and a knowledge base retrieves relevant documents."
  ],
  [
   121,
   "A manufacturing company uses Al to inspect products and find any damages or defects. Which type of Al application is the company using?",
   [
    "Recommendation system",
    "Natural language processing (NLP)",
    "Computer vision",
    "Image processing"
   ],
   "C",
   "Detecting defects requires interpreting visual content to decide whether a product is damaged."
  ],
  [
   122,
   "A company wants to create an ML model to predict customer satisfaction. The company needs fully automated model tuning. Which AWS service meets these requirements?",
   [
    "Amazon Personalize",
    "Amazon SageMaker",
    "Amazon Athena",
    "Amazon Comprehend"
   ],
   "B",
   "SageMaker automatic model tuning searches hyperparameter combinations against an objective metric."
  ],
  [
   123,
   "Which technique can a company use to lower bias and toxicity in generative Al applications during the post-processing ML lifecycle?",
   [
    "Human-in-the-loop",
    "Data augmentation",
    "Feature engineering",
    "Adversarial training"
   ],
   "A",
   "A reviewer can screen generated output for bias or harmful content after inference."
  ],
  [
   124,
   "A bank has fine-tuned a large language model (LLM) to expedite the loan approval process. During an extemal audit of the model, the company discovered that the model was approving loans at a faster pace for a specific demographic than for other demographics. How should the bank fix this issue MOST cost-effectively?",
   [
    "Include more diverse training data. Fine-tune the model again by using the new data.",
    "Use Retrieval Augmented Generation (RAG) with the fine-tuned model.",
    "Use AWS Trusted Advisor checks to eliminate bias.",
    "Pre-train a new LLM with more diverse training data."
   ],
   "A",
   "Fine-tuning again with more representative examples targets the disparity without the cost of pre-training from scratch."
  ],
  [
   125,
   "A company has developed a large language model (LLM) and wants to make the LLM available to multiple internal teams. The company needs to select the appropriate inference mode for each team. Select the correct inference mode from the following list for each use case. Each inference mode should be selected one or more times.",
   [
    "Batch transform",
    "Real-time inference"
   ],
   "BAB",
   "The chatbot and API need immediate responses. The weekend job can process a large dataset offline.",
   [
    "The company’s chatbot needs predictions from the LLM to understand users’ intent with minimal latency.",
    "A data processing job needs to query the LLM to process gigabytes of text files on weekends.",
    "The company’s engineering team needs to create an API that can process small pieces of text content and provide low-latency predictions."
   ]
  ],
  [
   126,
   "A company needs to log all requests made to its Amazon Bedrock API. The company must retain the logs securely for 5 years at the lowest possible cost. Which combination of AWS service and storage class meets these requirements? (Choose two.)",
   [
    "AWS CloudTrail",
    "Amazon CloudWatch",
    "AWS Audit Manager",
    "Amazon S3 Intelligent-Tiering",
    "Amazon S3 Standard"
   ],
   "AD",
   "CloudTrail records API events. Intelligent-Tiering can reduce storage costs as logs become less frequently accessed."
  ],
  [
   127,
   "An ecommerce company wants to improve search engine recommendations by customizing the results for each user of the company's ecommerce platform. Which AWS service meets these requirements?",
   [
    "Amazon Personalize",
    "Amazon Kendra",
    "Amazon Rekognition",
    "Amazon Transcribe"
   ],
   "A",
   "Personalize uses user history and preferences to rank results for each shopper."
  ],
  [
   128,
   "A hospital is developing an Al system to assist doctors in diagnosing diseases based on patient records and medical images. To comply with regulations, the sensitive patient data must not leave the country the data is located in. Which data governance strategy will ensure compliance and protect patient privacy?",
   [
    "Data residency",
    "Data quality",
    "Data discoverability",
    "Data enrichment"
   ],
   "A",
   "Data residency controls the geographic location where sensitive information is stored and processed."
  ],
  [
   129,
   "A company needs to monitor the performance of its ML systems by using a highly scalable AWS service. Which AWS service meets these requirements?",
   [
    "Amazon CloudWatch",
    "AWS CloudTrail",
    "AWS Trusted Advisor",
    "AWS Config"
   ],
   "A",
   "CloudWatch collects operational metrics and can issue alarms when performance changes."
  ],
  [
   130,
   "An Al practitioner is developing a prompt for an Amazon Titan model. The model is hosted on Amazon Bedrock. The Al practitioner is using the model to solve numerical reasoning challenges. The Al practitioner adds the following phrase to the end of the prompt: \"Ask the model to show its work by explaining its reasoning step by step.\" Which prompt engineering technique is the Al practitioner using?",
   [
    "Chain-of-thought prompting",
    "Prompt injection",
    "Few-shot prompting",
    "Prompt templating"
   ],
   "A",
   "The instruction explicitly asks for intermediate steps in a numerical solution."
  ],
  [
   131,
   "Which AWS service makes foundation models (FMs) available to help users build and scale generative Al applications?",
   [
    "Amazon Q Developer",
    "Amazon Bedrock",
    "Amazon Kendra",
    "Amazon Comprehend"
   ],
   "B",
   "Bedrock provides managed access to foundation models through a common service."
  ],
  [
   132,
   "A company's employees provide product descriptions and recommendations to customers when customers call the customer service center. These recommendations are based on where the customers are located. The company wants to use foundation models (FMs) to automate this process. Which AWS service meets these requirements?",
   [
    "Amazon Macie",
    "Amazon Transcribe",
    "Amazon Bedrock",
    "Amazon Textract"
   ],
   "C",
   "Bedrock lets the application generate product descriptions from supplied customer and location context."
  ],
  [
   133,
   "A company wants to enhance response quality for a large language model (LLM) for complex problem-solving tasks. The tasks require detailed reasoning and a step-by-step explanation process. Which prompt engineering technique meets these requirements?",
   [
    "Few-shot prompting",
    "Zero-shot prompting",
    "Directional stimulus prompting",
    "Chain-of-thought prompting"
   ],
   "D",
   "Asking for a sequence of intermediate steps is the defining feature of this prompt technique."
  ],
  [
   134,
   "A company wants to keep its foundation model (FM) relevant by using the most recent data. The company wants to implement a model training strategy that includes regular updates to the FM. Which solution meets these requirements?",
   [
    "Batch learning",
    "Continuous pre-training",
    "Static training",
    "Latent training"
   ],
   "B",
   "Continued pre-training updates an existing model with additional data without starting over."
  ],
  [
   135,
   "A company wants to develop ML applications to improve business operations and efficiency. Select the correct ML paradigm from the following list for each use case. Each ML paradigm should be selected one or more times.",
   [
    "Supervised learning",
    "Unsupervised learning"
   ],
   "AABB",
   "Classification uses labelled examples. K-means and typical dimensionality reduction methods such as PCA find structure without labels.",
   [
    "Binary classification",
    "Multi-class classification",
    "K-means clustering",
    "Dimensionality reduction"
   ]
  ],
  [
   136,
   "Which option is a characteristic of Al governance frameworks for building trust and deploying human-centered Al technologies?",
   [
    "Expanding initiatives across business units to create long-term business value",
    "Ensuring alignment with business standards, revenue goals, and stakeholder expectations",
    "Overcoming challenges to drive business transformation and growth",
    "Developing policies and guidelines for data, transparency, responsible AI, and compliance"
   ],
   "D",
   "Governance defines policies and responsibilities for handling data, managing risks and demonstrating compliance."
  ],
  [
   137,
   "An ecommerce company is using a generative Al chatbot to respond to customer inquiries. The company wants to measure the financial effect of the chatbot on the company's operations. Which metric should the company use?",
   [
    "Number of customer inquiries handled",
    "Cost of training AI models",
    "Cost for each customer conversation",
    "Average handled time (AHT)"
   ],
   "C",
   "Cost per conversation measures how much each customer interaction costs and supports before-and-after comparisons."
  ],
  [
   138,
   "A company wants to find groups for its customers based on the customers' demographics and buying patterns. Which algorithm should the company use to meet this requirement?",
   [
    "K-nearest neighbors (k-NN)",
    "K-means",
    "Decision tree",
    "Support vector machine"
   ],
   "B",
   "K-means finds customer groups by clustering similar observations around learned centres."
  ],
  [
   139,
   "A company's large language model (LLM) is experiencing hallucinations. How can the company decrease hallucinations?",
   [
    "Set up Agents for Amazon Bedrock to supervise the model training",
    "Use data pre-processing and remove any data that causes hallucinations.",
    "Decrease the temperature inference parameter for the model.",
    "Use a foundation model (FM) that is trained to not hallucinate"
   ],
   "C",
   "Lower temperature reduces randomness and may reduce unsupported claims, although it cannot guarantee factual accuracy."
  ],
  [
   140,
   "A company is using a large language model (LLM) on Amazon Bedrock to build a chatbot. The chatbot processes customer support requests. To resolve a request, the customer and the chatbot must interact a few times. Which solution gives the LLM the ability to use content from previous customer messages?",
   [
    "Turn on model invocation logging to collect messages.",
    "Add messages to themnodel prompt.",
    "Use Amazon Personalize to save conversation history.",
    "Use Provisioned Throughput for the LLM."
   ],
   "B",
   "Including earlier turns gives the model the context needed to interpret follow-up messages."
  ]
 ]
]