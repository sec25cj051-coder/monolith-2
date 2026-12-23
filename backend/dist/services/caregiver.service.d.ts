export declare function listConnections(caregiverId: string): Promise<({
    receiver: {
        patientProfile: {
            id: string;
            userId: string;
            createdAt: Date;
            updatedAt: Date;
            dateOfBirth: Date | null;
            gender: string | null;
            bloodGroup: string | null;
            address: string | null;
            emergencyContact: string | null;
            emergencyPhone: string | null;
            medicalHistory: string | null;
        } | null;
        id: string;
        email: string;
        language: import(".prisma/client").$Enums.Language;
        fullName: string;
    };
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    status: string;
    giverId: string;
    receiverId: string;
    consentGranted: boolean;
})[]>;
export declare function acceptConnection(connectionId: string, caregiverId: string): Promise<{
    receiver: {
        id: string;
        fullName: string;
    };
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    status: string;
    giverId: string;
    receiverId: string;
    consentGranted: boolean;
}>;
export declare function createConnection(data: {
    giverId: string;
    receiverId: string;
}): Promise<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    status: string;
    giverId: string;
    receiverId: string;
    consentGranted: boolean;
}>;
//# sourceMappingURL=caregiver.service.d.ts.map