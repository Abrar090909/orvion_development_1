import React, { useState, useEffect } from "react";
import AdminSidebar from "../../components/admin/AdminSidebar";
import projectService from "../../services/projectService";
import { createNotification, NotificationTemplates } from "../../services/notificationService";
import "../../styles/admin/ManageProjects.css"; // Reusing styles for consistency

function ProjectRequests() {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadRequests();
    }, []);

    const loadRequests = async () => {
        try {
            setLoading(true);
            // Fetch all requests
            const allRequests = await projectService.fetchAllRequests();

            // We also need project details to show project names
            const enrichedRequests = await Promise.all(allRequests.map(async (req) => {
                try {
                    const project = await projectService.fetchProjectById(req.projectId);
                    return { ...req, projectTitle: project.title, projectStatus: project.status };
                } catch (e) {
                    return { ...req, projectTitle: "Unknown Project", projectStatus: "Unknown" };
                }
            }));

            // Sort by status (pending first) and then date
            enrichedRequests.sort((a, b) => {
                if (a.status === 'pending' && b.status !== 'pending') return -1;
                if (a.status !== 'pending' && b.status === 'pending') return 1;
                return new Date(b.requestedAt) - new Date(a.requestedAt);
            });

            setRequests(enrichedRequests);
        } catch (error) {
            console.error("Error loading requests:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (request) => {
        if (!window.confirm(`Approve request from ${request.userName} for "${request.projectTitle}"?`)) return;

        try {
            // 1. Assign Project to User
            await projectService.assignFreelancer(request.projectId, request.userId, request.userName);

            // 2. Update Request Status to 'approved'
            await projectService.updateRequestStatus(request._id, 'approved');

            // 3. Notify User
            await createNotification(
                request.userId,
                NotificationTemplates.projectAssigned(request.projectTitle)
            );

            alert("Request approved and project assigned!");
            loadRequests();
        } catch (error) {
            console.error("Error approving request:", error);
            alert("Failed to approve request.");
        }
    };

    const handleReject = async (request) => {
        if (!window.confirm(`Reject request from ${request.userName}?`)) return;

        try {
            // 1. Update Request Status to 'rejected'
            await projectService.updateRequestStatus(request._id, 'rejected');

            // 2. Notify User (Optional but good practice)
            await createNotification(
                request.userId,
                NotificationTemplates.systemUpdate(
                    "Project Request Rejected",
                    `Your request for "${request.projectTitle}" was not approved.`
                )
            );

            alert("Request rejected.");
            loadRequests();
        } catch (error) {
            console.error("Error rejecting request:", error);
            alert("Failed to reject request.");
        }
    };

    return (
        <div className="admin-layout">
            <AdminSidebar />
            <div className="admin-content">
                <div className="page-header">
                    <h1 className="admin-title">Project Requests</h1>
                </div>

                {loading ? (
                    <p>Loading requests...</p>
                ) : (
                    <div className="projects-table-wrapper">
                        <table className="projects-table">
                            <thead>
                                <tr>
                                    <th>User</th>
                                    <th>Project</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {requests.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" style={{ textAlign: 'center' }}>No requests found</td>
                                    </tr>
                                ) : (
                                    requests.map((req) => (
                                        <tr key={req._id} style={{ opacity: req.status !== 'pending' ? 0.6 : 1 }}>
                                            <td>{req.userName}</td>
                                            <td>{req.projectTitle}</td>
                                            <td>{new Date(req.requestedAt).toLocaleDateString()}</td>
                                            <td>
                                                <span style={{
                                                    padding: '0.25rem 0.75rem',
                                                    borderRadius: '100px',
                                                    fontSize: '0.85rem',
                                                    fontWeight: '600',
                                                    background:
                                                        req.status === 'approved' ? '#f6ffed' :
                                                            req.status === 'rejected' ? '#fff1f0' : '#e6f7ff',
                                                    color:
                                                        req.status === 'approved' ? '#52c41a' :
                                                            req.status === 'rejected' ? '#ff4d4f' : '#1890ff',
                                                    border: `1px solid ${req.status === 'approved' ? '#b7eb8f' :
                                                            req.status === 'rejected' ? '#ffa39e' : '#91d5ff'
                                                        }`
                                                }}>
                                                    {req.status.toUpperCase()}
                                                </span>
                                            </td>
                                            <td>
                                                {req.status === 'pending' && (
                                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                        <button
                                                            onClick={() => handleApprove(req)}
                                                            style={{
                                                                background: '#52c41a',
                                                                color: 'white',
                                                                border: 'none',
                                                                padding: '0.4rem 0.8rem',
                                                                borderRadius: '4px',
                                                                cursor: 'pointer',
                                                                fontSize: '0.9rem'
                                                            }}
                                                        >
                                                            Approve
                                                        </button>
                                                        <button
                                                            onClick={() => handleReject(req)}
                                                            style={{
                                                                background: '#ff4d4f',
                                                                color: 'white',
                                                                border: 'none',
                                                                padding: '0.4rem 0.8rem',
                                                                borderRadius: '4px',
                                                                cursor: 'pointer',
                                                                fontSize: '0.9rem'
                                                            }}
                                                        >
                                                            Reject
                                                        </button>
                                                    </div>
                                                )}
                                                {req.status !== 'pending' && (
                                                    <span style={{ color: '#888', fontSize: '0.9rem' }}>
                                                        {req.status === 'approved' ? 'Assigned' : 'Closed'}
                                                    </span>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ProjectRequests;
