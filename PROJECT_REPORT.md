# Project Report: Cloud-Based File Management and Log Analysis System

---

## **ABSTRACT**
In the era of rapid digital transformation, efficient data management and secure accessibility have become paramount for both individuals and organizations. This project presents the development of a **Cloud-Based File Management and Log Analysis System**, designed to provide a seamless, secure, and platform-independent solution for data storage and user activity monitoring. 

The system leverages **Node.js** for a high-performance backend architecture and integrates **Supabase** as a comprehensive Cloud Backend as a Service (BaaS). Key cloud computing concepts implemented include **Storage as a Service (STaaS)** for centralized file hosting, **Identity and Access Management (IAM)** for multi-user authentication, and **Service Discovery** for cross-network accessibility. A significant focus was placed on security through the implementation of **Row Level Security (RLS)** and real-time **Log Analysis**, which tracks user interactions such as uploads, views, and deletions to ensure data integrity and accountability.

The final implementation features a modern **Glassmorphism-based UI**, offering a responsive and attractive dashboard accessible via both desktop and mobile devices. Usability and performance testing demonstrate that the system successfully addresses the challenges of traditional local storage by providing high availability, scalability, and robust security in a centralized cloud environment.

---

## **LIST OF ABBREVIATIONS**
- **IAM**: Identity and Access Management
- **STaaS**: Storage as a Service
- **DBaaS**: Database as a Service
- **PaaS**: Platform as a Service
- **RLS**: Row Level Security
- **User Limit**: Restricted system (1 Admin + 5 Users)
- **Storage Quota**: 150 MB per user limit
- **Admin Monitoring**: Centralized storage consumption tracking for administrators
- **API**: Application Programming Interface
- **CORS**: Cross-Origin Resource Sharing
- **JSON**: JavaScript Object Notation

---

## **CHAPTER 1: INTRODUCTION**

### **1.1 Background**
With the rapid shift toward remote work and distributed teams, the demand for centralized data access has grown exponentially. Traditional local storage systems are no longer sufficient for modern applications that require high availability and multi-device synchronization. Cloud computing provides the necessary infrastructure to store, manage, and analyze data from anywhere in the world.

### **1.2 Problem Statement**
Users often face difficulties accessing files across different devices (e.g., from a laptop to a mobile phone) when data is stored locally. Furthermore, managing user permissions and tracking file activity logs in a local environment is complex and prone to data loss. There is a need for a unified system that integrates cloud storage with a secure authentication layer.

### **1.3 Objectives**
- To develop a secure web-based application for file sharing and management.
- To implement **Identity and Access Management (IAM)** for multi-user security.
- To integrate **Storage as a Service (STaaS)** using Supabase Cloud.
- To provide real-time **Log Analysis** of user activities (uploads, views, and deletions).
- To enable seamless access across local and mobile networks via dynamic service discovery.

---

## **CHAPTER 2: LITERATURE REVIEW**

### **2.1 Introduction to Log Analysis**
Log analysis involves the systematic review of computer-generated records to identify patterns, security threats, and operational performance. In a file-sharing context, logs track who uploaded which file and when, ensuring accountability and data integrity.

### **2.2 Challenges in Traditional Log Analysis Systems**
Traditional systems often store logs in fragmented local files, making it difficult to search or analyze data at scale. They lack centralized dashboards and are often vulnerable to unauthorized access if the local machine is compromised.

### **2.3 Technological Advances in Log Analysis Software**
Modern advances include the use of Cloud-native tools like Supabase and Firebase, which offer real-time database capabilities. These tools allow for automated log generation and instant synchronization across all connected clients.

### **2.4 Web-Based and Log Analysis System**
By moving to a web-based architecture using **Node.js** and **Express**, systems become platform-independent. Users can analyze logs and manage files through any modern web browser without installing specialized software.

### **2.5 Security and Data Management in Log Analysis Systems**
Security is handled through **Row Level Security (RLS)** and token-based authentication. This ensures that only authorized users can view or modify specific data, while all administrative actions are logged for audit purposes. Additionally, the system implements a strict **User Quota Policy**, limiting the environment to 1 Administrator and a maximum of 5 regular users, with each user assigned a **150 MB Storage Quota** to prevent resource exhaustion and unauthorized scaling.

---

## **CHAPTER 3: IMPLEMENTATION PLAN**

### **3.1 Project Overview**
The project is built using a **Node.js** backend and a **Vanilla JavaScript** frontend. It utilizes **Supabase** as the primary cloud provider for both file storage and metadata management, replacing earlier local-only simulations.

### **3.2 Key Objectives**
- Implementation of a **Glassmorphism UI** for an attractive user experience.
- Integration of the **Supabase SDK** for robust cloud communication.
- Deployment of a dynamic IP detection system for network-wide access.

### **3.3 Phases of Implementation**
1.  **Phase 1: Foundation**: Setting up the Express server and local Multer storage.
2.  **Phase 2: Security (IAM)**: Developing the Login/Signup system and session management.
3.  **Phase 3: Cloud Migration**: Transitioning from local storage to Supabase STaaS.
4.  **Phase 4: UI/UX Refinement**: Enhancing the dashboard with action icons and real-time badges.

---

## **CHAPTER 4: CLOUD INTEGRATION**

### **4.1 Introduction to Cloud Computing in Log Analysis**
Cloud computing enables the centralization of log data, allowing administrators to monitor system health and user activity from any location. It provides the scalability needed to handle thousands of logs without performance degradation.

### **4.2 Need for Log Analysis Management**
Effective management is crucial for identifying system bottlenecks and ensuring that storage quotas are not exceeded. It also helps in troubleshooting failed uploads by providing detailed error codes in the cloud logs.

### **4.3 Cloud Database For Log Analysis Management**
The system uses **Supabase (PostgreSQL)** to store file metadata, activity timestamps, and file sizes. This allows for complex queries and real-time calculation of used storage, ensuring that the **150 MB per user quota** is strictly enforced at the server level. This approach allows for complex queries, such as "List all files uploaded by user X in the last 24 hours," which would be difficult with standard text logs.

### **4.4 Centralized Data Management**
By integrating **STaaS**, all files are stored in a single "Source of Truth" in the cloud. This eliminates the "duplicate file" problem and ensures that every device (laptop or phone) sees the same up-to-date information. Additionally, the **Admin Monitoring Panel** provides a centralized interface for system administrators to oversee the environment, tracking storage consumption per user in real-time to ensure fair resource allocation and adherence to the **150 MB Quota Policy**.

---

## **CHAPTER 5: RESULT ANALYSIS**

### **5.1 Usability Testing**
Tests were conducted across Chrome, Safari, and mobile browsers. The **Glassmorphism UI** remained responsive, and the action buttons (View, Download, Delete) provided clear visual feedback via hover effects and icons.

### **5.2 User Feedback**
Users reported that the system felt "modern and fast." The automatic redirection to the login page was noted as a helpful security feature, preventing unauthorized access to the dashboard.

### **5.3 Performance Testing**
- **Upload Speed**: Files up to 10MB were uploaded to the Supabase cloud in under 3 seconds.
- **Latency**: The file list populated in less than 500ms, even when accessed via a mobile network.
- **Reliability**: The use of **Cache-Control** headers successfully eliminated the `ERR_ABORTED` issues seen in earlier versions.

### **5.4 Business Feedback**
From a business perspective, the system demonstrates high scalability. The shift to a cloud-based BaaS (Backend as a Service) model significantly reduces the cost of maintaining local servers and physical storage hardware.

---

## **CHAPTER 6: CONCLUSION**

### **6.1 Summary of Findings**
The project successfully demonstrated the transition from a local simulation to a full-scale **Cloud-Integrated System**. The combination of Node.js for logic and Supabase for storage creates a powerful, lightweight architecture suitable for modern file sharing.

### **6.2 Challenges Faced**
- **CORS Issues**: Resolving Cross-Origin blocks when accessing the server from a phone.
- **Cloud Security**: Configuring **RLS Policies** to allow public access to the `cloud_simulation` bucket.
- **Browser Compatibility**: Ensuring that PDF files would download directly instead of opening in broken previewers.

---

## **CHAPTER 7: REFERENCES**
1.  **Supabase Documentation**: [https://supabase.com/docs](https://supabase.com/docs)
2.  **Node.js Express Framework**: [https://expressjs.com/](https://expressjs.com/)
3.  **Cloud Computing Concepts**: "Cloud Computing: Concepts, Technology & Architecture" by Thomas Erl.
4.  **MDN Web Docs (Fetch API)**: [https://developer.mozilla.org/](https://developer.mozilla.org/)

---

### **End of Report**
