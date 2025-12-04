export const PRODUCTS = [
    {
        id: 'CNC-MILL-04',
        name: 'High-Precision CNC Milling Center',
        category: 'Machining',
        location: 'Sector 7G',
        installDate: '2022-05-15',
        status: 'Operational',
        statusColor: 'emerald',
        modelConfig: { color: '#cbd5e1', speed: 1 },
        description: "The CNC-MILL-04 is a 5-axis vertical machining center designed for high-speed, high-precision cutting of complex parts. It features a 15,000 RPM spindle and a 30-tool automatic tool changer.",
        specs: [
            // Mechanical Specifications
            { id: 'P-001', parameter: 'Axis X Travel', value: '800', unit: 'mm', status: 'Normal' },
            { id: 'P-002', parameter: 'Axis Y Travel', value: '600', unit: 'mm', status: 'Normal' },
            { id: 'P-003', parameter: 'Axis Z Travel', value: '500', unit: 'mm', status: 'Normal' },
            { id: 'P-004', parameter: 'Table Size', value: '1000 x 500', unit: 'mm', status: 'Normal' },
            { id: 'P-005', parameter: 'Max Table Load', value: '500', unit: 'kg', status: 'Normal' },
            { id: 'P-006', parameter: 'Spindle Taper', value: 'ISO 40', unit: '-', status: 'Normal' },

            // Performance Specifications
            { id: 'P-007', parameter: 'Spindle Speed', value: '15000', unit: 'RPM', status: 'Normal' },
            { id: 'P-008', parameter: 'Spindle Motor Power', value: '18.5', unit: 'kW', status: 'Normal' },
            { id: 'P-009', parameter: 'Rapid Traverse X/Y', value: '48', unit: 'm/min', status: 'Normal' },
            { id: 'P-010', parameter: 'Rapid Traverse Z', value: '36', unit: 'm/min', status: 'Normal' },
            { id: 'P-011', parameter: 'Cutting Feed Rate', value: '1-10000', unit: 'mm/min', status: 'Normal' },
            { id: 'P-012', parameter: 'Positioning Accuracy', value: '±0.005', unit: 'mm', status: 'Normal' },
            { id: 'P-013', parameter: 'Repeatability', value: '±0.003', unit: 'mm', status: 'Normal' },

            // Operational Parameters
            { id: 'P-014', parameter: 'Tool Magazine Capacity', value: '30', unit: 'tools', status: 'Normal' },
            { id: 'P-015', parameter: 'Max Tool Diameter', value: '125', unit: 'mm', status: 'Normal' },
            { id: 'P-016', parameter: 'Max Tool Length', value: '300', unit: 'mm', status: 'Normal' },
            { id: 'P-017', parameter: 'Max Tool Weight', value: '8', unit: 'kg', status: 'Normal' },
            { id: 'P-018', parameter: 'Tool Change Time', value: '2.5', unit: 'sec', status: 'Normal' },

            // Electrical & Environmental
            { id: 'P-019', parameter: 'Power Consumption', value: '450', unit: 'kW', status: 'Normal' },
            { id: 'P-020', parameter: 'Voltage', value: '400', unit: 'V', status: 'Normal' },
            { id: 'P-021', parameter: 'Frequency', value: '50', unit: 'Hz', status: 'Normal' },
            { id: 'P-022', parameter: 'Coolant Tank Capacity', value: '250', unit: 'L', status: 'Normal' },
            { id: 'P-023', parameter: 'Coolant Pressure', value: '12.5', unit: 'Bar', status: 'Normal' },
            { id: 'P-024', parameter: 'Air Pressure Required', value: '6', unit: 'Bar', status: 'Normal' },
            { id: 'P-025', parameter: 'Operating Temperature', value: '15-35', unit: '°C', status: 'Normal' },
            { id: 'P-026', parameter: 'Vibration Level', value: '0.05', unit: 'mm/s', status: 'Warning' },
            { id: 'P-027', parameter: 'Noise Level', value: '75', unit: 'dB', status: 'Normal' },

            // Physical Dimensions
            { id: 'P-028', parameter: 'Machine Length', value: '3200', unit: 'mm', status: 'Normal' },
            { id: 'P-029', parameter: 'Machine Width', value: '2800', unit: 'mm', status: 'Normal' },
            { id: 'P-030', parameter: 'Machine Height', value: '2900', unit: 'mm', status: 'Normal' },
            { id: 'P-031', parameter: 'Machine Weight', value: '8500', unit: 'kg', status: 'Normal' },
        ],
        files: [
            // Manuals & Documentation
            { name: 'Operator_Manual_v2.3.pdf', type: 'pdf', size: '4.5 MB', date: '2022-05-10', category: 'Manual' },
            { name: 'Programming_Guide.pdf', type: 'pdf', size: '3.2 MB', date: '2022-05-10', category: 'Manual' },
            { name: 'Maintenance_Manual.pdf', type: 'pdf', size: '6.8 MB', date: '2022-05-10', category: 'Manual' },
            { name: 'Safety_Protocol.ppt', type: 'ppt', size: '2.8 MB', date: '2023-01-15', category: 'Safety' },
            { name: 'Emergency_Procedures.pdf', type: 'pdf', size: '1.5 MB', date: '2023-01-15', category: 'Safety' },

            // Maintenance & Service
            { name: 'Maintenance_Log_2024.xlsx', type: 'excel', size: '1.8 MB', date: '2024-11-01', category: 'Maintenance' },
            { name: 'Maintenance_Log_2023.xlsx', type: 'excel', size: '1.2 MB', date: '2023-12-31', category: 'Maintenance' },
            { name: 'Service_History.xlsx', type: 'excel', size: '950 KB', date: '2024-10-15', category: 'Maintenance' },
            { name: 'Preventive_Maintenance_Schedule.pdf', type: 'pdf', size: '800 KB', date: '2024-01-01', category: 'Maintenance' },

            // Technical Data
            { name: 'Sensor_Data_Export_Nov2024.csv', type: 'csv', size: '2.1 MB', date: '2024-11-01', category: 'Data' },
            { name: 'Sensor_Data_Export_Oct2024.csv', type: 'csv', size: '1.9 MB', date: '2024-10-01', category: 'Data' },
            { name: 'Performance_Analytics_Q4.xlsx', type: 'excel', size: '3.5 MB', date: '2024-10-25', category: 'Analytics' },
            { name: 'Calibration_Report_2024.pdf', type: 'pdf', size: '2.2 MB', date: '2024-09-15', category: 'Calibration' },
            { name: 'Accuracy_Test_Results.xlsx', type: 'excel', size: '1.1 MB', date: '2024-09-15', category: 'Calibration' },

            // Training & Procedures
            { name: 'Operator_Training_Slides.ppt', type: 'ppt', size: '8.5 MB', date: '2023-06-20', category: 'Training' },
            { name: 'Advanced_Programming_Workshop.ppt', type: 'ppt', size: '12.3 MB', date: '2023-08-10', category: 'Training' },
            { name: 'Standard_Operating_Procedures.pdf', type: 'pdf', size: '2.7 MB', date: '2024-01-05', category: 'Procedures' },

            // Compliance & Certification
            { name: 'CE_Certification.pdf', type: 'pdf', size: '1.2 MB', date: '2022-04-20', category: 'Compliance' },
            { name: 'ISO_9001_Certificate.pdf', type: 'pdf', size: '850 KB', date: '2023-03-15', category: 'Compliance' },
            { name: 'Safety_Inspection_Report_2024.pdf', type: 'pdf', size: '1.5 MB', date: '2024-06-10', category: 'Compliance' },
        ],
        drawingId: 'DWG-2024-004.pdf'
    },
    {
        id: 'LATHE-02',
        name: 'Heavy-Duty Industrial Lathe',
        category: 'Turning',
        location: 'Sector 4B',
        installDate: '2021-11-20',
        status: 'Maintenance',
        statusColor: 'amber',
        modelConfig: { color: '#94a3b8', speed: 0 },
        description: "LATHE-02 is a robust turning center capable of handling large diameter workpieces. It is currently undergoing scheduled maintenance for the main motor drive.",
        specs: [
            { id: 'L-001', parameter: 'Max RPM', value: '3000', unit: 'RPM', status: 'Normal' },
            { id: 'L-002', parameter: 'Chuck Size', value: '250', unit: 'mm', status: 'Normal' },
            { id: 'L-003', parameter: 'Motor Power', value: '15', unit: 'kW', status: 'Warning' },
            { id: 'L-004', parameter: 'Bed Width', value: '400', unit: 'mm', status: 'Normal' },
            { id: 'L-005', parameter: 'Max Turning Dia', value: '500', unit: 'mm', status: 'Normal' },
        ],
        files: [
            { name: 'Repair_Schedule.xlsx', type: 'excel', size: '800 KB', date: '2023-10-27' },
            { name: 'Motor_Specs.pdf', type: 'pdf', size: '2.1 MB', date: '2021-11-01' },
        ],
        drawingId: 'DWG-LATHE-02.pdf'
    },
    {
        id: 'ROBOT-ARM-01',
        name: '6-Axis Assembly Robot',
        category: 'Automation',
        location: 'Assembly Line A',
        installDate: '2023-01-10',
        status: 'Error',
        statusColor: 'red',
        modelConfig: { color: '#ef4444', speed: 0.2 },
        description: "ROBOT-ARM-01 is a high-speed assembly robot used for pick-and-place operations. It is currently in an error state due to a servo overheat event.",
        specs: [
            { id: 'R-001', parameter: 'Payload', value: '10', unit: 'kg', status: 'Normal' },
            { id: 'R-002', parameter: 'Reach', value: '1200', unit: 'mm', status: 'Normal' },
            { id: 'R-003', parameter: 'Servo Temp', value: '85', unit: '°C', status: 'Critical' },
            { id: 'R-004', parameter: 'Repeatability', value: '0.02', unit: 'mm', status: 'Normal' },
            { id: 'R-005', parameter: 'Axis 1 Range', value: '±170', unit: 'deg', status: 'Normal' },
        ],
        files: [
            { name: 'Error_Logs_Dump.csv', type: 'csv', size: '120 KB', date: '2023-10-28' },
            { name: 'Calibration_Report.pdf', type: 'pdf', size: '1.5 MB', date: '2023-01-10' },
            { name: 'Training_Slides.ppt', type: 'ppt', size: '5.2 MB', date: '2023-02-01' },
        ],
        drawingId: 'DWG-ROBOT-01.pdf'
    }
];
