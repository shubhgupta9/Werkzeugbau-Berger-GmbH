// Mock data for collaboration space
export const STAKEHOLDER_TYPES = {
    CUSTOMER: 'customer',
    ENGINEER: 'engineer',
    MANUFACTURER: 'manufacturer',
    AUDITOR: 'auditor',
    REGULATOR: 'regulator'
};

export const STAKEHOLDER_CONFIG = {
    [STAKEHOLDER_TYPES.CUSTOMER]: {
        label: 'Customer',
        color: 'blue',
        bgClass: 'bg-blue-50',
        borderClass: 'border-blue-200',
        textClass: 'text-blue-900',
        badgeClass: 'bg-blue-100 text-blue-700'
    },
    [STAKEHOLDER_TYPES.ENGINEER]: {
        label: 'Berger Engineer',
        color: 'green',
        bgClass: 'bg-green-50',
        borderClass: 'border-green-200',
        textClass: 'text-green-900',
        badgeClass: 'bg-green-100 text-green-700'
    },
    [STAKEHOLDER_TYPES.MANUFACTURER]: {
        label: 'Third-Party Manufacturer',
        color: 'orange',
        bgClass: 'bg-orange-50',
        borderClass: 'border-orange-200',
        textClass: 'text-orange-900',
        badgeClass: 'bg-orange-100 text-orange-700'
    },
    [STAKEHOLDER_TYPES.AUDITOR]: {
        label: 'Auditor',
        color: 'purple',
        bgClass: 'bg-purple-50',
        borderClass: 'border-purple-200',
        textClass: 'text-purple-900',
        badgeClass: 'bg-purple-100 text-purple-700'
    },
    [STAKEHOLDER_TYPES.REGULATOR]: {
        label: 'Regulator',
        color: 'red',
        bgClass: 'bg-red-50',
        borderClass: 'border-red-200',
        textClass: 'text-red-900',
        badgeClass: 'bg-red-100 text-red-700'
    }
};

export const CONVERSATION_GROUPS = {
    MY_TOOLS: 'my_tools',
    AUDITS: 'audits_compliance',
    SUPPLIERS: 'suppliers'
};

export const CONVERSATIONS = [
    {
        id: 'conv-1',
        group: CONVERSATION_GROUPS.MY_TOOLS,
        toolId: 'CNC-MILL-04',
        title: 'Customer Support',
        stakeholderType: STAKEHOLDER_TYPES.CUSTOMER,
        unreadCount: 3,
        lastMessage: 'Can you provide the latest maintenance schedule?',
        lastMessageTime: new Date(Date.now() - 1800000), // 30 min ago
        participants: ['John Smith (Customer)', 'Sarah Chen (Engineer)']
    },
    {
        id: 'conv-2',
        group: CONVERSATION_GROUPS.MY_TOOLS,
        toolId: 'CNC-MILL-04',
        title: 'Technical Specifications',
        stakeholderType: STAKEHOLDER_TYPES.ENGINEER,
        unreadCount: 0,
        lastMessage: 'Updated the parameter set for the new configuration.',
        lastMessageTime: new Date(Date.now() - 7200000), // 2 hours ago
        participants: ['Sarah Chen (Engineer)', 'Mike Johnson (Engineer)']
    },
    {
        id: 'conv-3',
        group: CONVERSATION_GROUPS.AUDITS,
        toolId: 'CNC-MILL-04',
        title: 'Auditor Q&A',
        stakeholderType: STAKEHOLDER_TYPES.AUDITOR,
        unreadCount: 1,
        lastMessage: 'Please confirm the compliance documentation is complete.',
        lastMessageTime: new Date(Date.now() - 3600000), // 1 hour ago
        participants: ['Dr. Emma Wilson (Auditor)', 'Sarah Chen (Engineer)']
    },
    {
        id: 'conv-4',
        group: CONVERSATION_GROUPS.AUDITS,
        toolId: 'CNC-MILL-04',
        title: 'Regulatory Review',
        stakeholderType: STAKEHOLDER_TYPES.REGULATOR,
        unreadCount: 0,
        lastMessage: 'All safety certifications are approved.',
        lastMessageTime: new Date(Date.now() - 86400000), // 1 day ago
        participants: ['Robert Brown (Regulator)', 'Sarah Chen (Engineer)']
    },
    {
        id: 'conv-5',
        group: CONVERSATION_GROUPS.SUPPLIERS,
        toolId: 'CNC-MILL-04',
        title: 'Manufacturing Process',
        stakeholderType: STAKEHOLDER_TYPES.MANUFACTURER,
        unreadCount: 2,
        lastMessage: 'The new component batch is ready for inspection.',
        lastMessageTime: new Date(Date.now() - 5400000), // 90 min ago
        participants: ['TechParts GmbH (Manufacturer)', 'Mike Johnson (Engineer)']
    }
];

export const MESSAGES = {
    'conv-1': [
        {
            id: 'msg-1',
            senderId: 'user-customer-1',
            senderName: 'John Smith',
            senderRole: STAKEHOLDER_TYPES.CUSTOMER,
            content: 'Hello, I need some information about the maintenance schedule for CNC-MILL-04.',
            timestamp: new Date(Date.now() - 7200000),
            artifacts: []
        },
        {
            id: 'msg-2',
            senderId: 'user-engineer-1',
            senderName: 'Sarah Chen',
            senderRole: STAKEHOLDER_TYPES.ENGINEER,
            content: 'Hi John! I can help you with that. Let me share the current maintenance documentation.',
            timestamp: new Date(Date.now() - 7000000),
            artifacts: [
                { type: 'document', name: 'Maintenance_Schedule_Q4.pdf', id: 'doc-123' }
            ]
        },
        {
            id: 'msg-3',
            senderId: 'user-customer-1',
            senderName: 'John Smith',
            senderRole: STAKEHOLDER_TYPES.CUSTOMER,
            content: 'Thank you! Can you also share the 3D model view so I can see the component locations?',
            timestamp: new Date(Date.now() - 3600000),
            artifacts: []
        },
        {
            id: 'msg-4',
            senderId: 'user-engineer-1',
            senderName: 'Sarah Chen',
            senderRole: STAKEHOLDER_TYPES.ENGINEER,
            content: 'Absolutely. Here\'s the 3D twin view with the maintenance points highlighted.',
            timestamp: new Date(Date.now() - 3500000),
            artifacts: [
                { type: '3d-view', name: 'CNC-MILL-04 3D Model', id: '3d-001' }
            ]
        },
        {
            id: 'msg-5',
            senderId: 'user-customer-1',
            senderName: 'John Smith',
            senderRole: STAKEHOLDER_TYPES.CUSTOMER,
            content: 'Can you provide the latest maintenance schedule?',
            timestamp: new Date(Date.now() - 1800000),
            artifacts: []
        }
    ],
    'conv-3': [
        {
            id: 'msg-10',
            senderId: 'user-auditor-1',
            senderName: 'Dr. Emma Wilson',
            senderRole: STAKEHOLDER_TYPES.AUDITOR,
            content: 'I need to review the compliance documentation for the annual audit. Can you provide access to all relevant certifications?',
            timestamp: new Date(Date.now() - 86400000),
            artifacts: []
        },
        {
            id: 'msg-11',
            senderId: 'user-engineer-1',
            senderName: 'Sarah Chen',
            senderRole: STAKEHOLDER_TYPES.ENGINEER,
            content: 'Of course. I\'ve linked all the compliance documents and the audit trail for this tool.',
            timestamp: new Date(Date.now() - 82800000),
            artifacts: [
                { type: 'document', name: 'ISO_9001_Certificate.pdf', id: 'doc-201' },
                { type: 'document', name: 'Safety_Compliance_Report.pdf', id: 'doc-202' },
                { type: 'audit-trail', name: 'Audit Trail 2024', id: 'audit-001' }
            ]
        },
        {
            id: 'msg-12',
            senderId: 'user-auditor-1',
            senderName: 'Dr. Emma Wilson',
            senderRole: STAKEHOLDER_TYPES.AUDITOR,
            content: 'Please confirm the compliance documentation is complete.',
            timestamp: new Date(Date.now() - 3600000),
            artifacts: []
        }
    ],
    'conv-5': [
        {
            id: 'msg-20',
            senderId: 'user-mfg-1',
            senderName: 'TechParts GmbH',
            senderRole: STAKEHOLDER_TYPES.MANUFACTURER,
            content: 'We\'ve completed the manufacturing of the replacement components according to the specifications.',
            timestamp: new Date(Date.now() - 172800000),
            artifacts: [
                { type: 'drawing', name: 'Component_CAD_Drawing.pdf', id: 'cad-301' }
            ]
        },
        {
            id: 'msg-21',
            senderId: 'user-engineer-2',
            senderName: 'Mike Johnson',
            senderRole: STAKEHOLDER_TYPES.ENGINEER,
            content: 'Great! Can you share the quality inspection results?',
            timestamp: new Date(Date.now() - 169200000),
            artifacts: []
        },
        {
            id: 'msg-22',
            senderId: 'user-mfg-1',
            senderName: 'TechParts GmbH',
            senderRole: STAKEHOLDER_TYPES.MANUFACTURER,
            content: 'The new component batch is ready for inspection.',
            timestamp: new Date(Date.now() - 5400000),
            artifacts: [
                { type: 'document', name: 'Quality_Inspection_Report.pdf', id: 'doc-401' }
            ]
        }
    ]
};

// Current user role (can be changed to simulate different users)
export const CURRENT_USER = {
    id: 'user-engineer-1',
    name: 'Sarah Chen',
    role: STAKEHOLDER_TYPES.ENGINEER,
    email: 'sarah.chen@berger.com'
};

// Role-based permissions
export const ROLE_PERMISSIONS = {
    [STAKEHOLDER_TYPES.CUSTOMER]: {
        canView: ['documentation', 'baselines', 'specifications', '3d-view', 'drawings'],
        canEdit: [],
        canShare: ['feedback', 'questions']
    },
    [STAKEHOLDER_TYPES.ENGINEER]: {
        canView: ['all'],
        canEdit: ['all'],
        canShare: ['all']
    },
    [STAKEHOLDER_TYPES.MANUFACTURER]: {
        canView: ['process-info', 'change-requests', 'technical-specs', 'drawings'],
        canEdit: ['manufacturing-data'],
        canShare: ['quality-reports', 'delivery-updates']
    },
    [STAKEHOLDER_TYPES.AUDITOR]: {
        canView: ['compliance-docs', 'audit-trails', 'certifications', 'safety-reports'],
        canEdit: [],
        canShare: ['audit-findings', 'recommendations']
    },
    [STAKEHOLDER_TYPES.REGULATOR]: {
        canView: ['compliance-docs', 'safety-reports', 'certifications', 'incident-reports'],
        canEdit: [],
        canShare: ['regulatory-decisions', 'compliance-status']
    }
};

// Available artifacts for linking
export const AVAILABLE_ARTIFACTS = [
    { id: '3d-001', type: '3d-view', name: 'CNC-MILL-04 3D Model', icon: 'Box' },
    { id: 'cad-001', type: 'drawing', name: 'Technical Drawing - Front View', icon: 'FileText' },
    { id: 'doc-001', type: 'document', name: 'User Manual v2.3', icon: 'FileText' },
    { id: 'doc-002', type: 'document', name: 'Maintenance Schedule Q4', icon: 'FileText' },
    { id: 'param-001', type: 'parameters', name: 'Operating Parameters Set A', icon: 'Settings' },
    { id: 'spec-001', type: 'specifications', name: 'Technical Specifications', icon: 'Table' }
];
