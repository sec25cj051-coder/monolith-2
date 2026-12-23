export declare function createConsent(data: {
    patientId: string;
    requesterId: string;
    scope: string;
    expiresAt?: Date;
}): Promise<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    patientId: string;
    status: import(".prisma/client").$Enums.ConsentStatus;
    scope: string;
    grantedAt: Date | null;
    revokedAt: Date | null;
    expiresAt: Date | null;
    requesterId: string;
}>;
export declare function hasConsent(patientId: string, requesterId: string, scope: string): Promise<boolean>;
export declare function grantConsent(id: string): Promise<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    patientId: string;
    status: import(".prisma/client").$Enums.ConsentStatus;
    scope: string;
    grantedAt: Date | null;
    revokedAt: Date | null;
    expiresAt: Date | null;
    requesterId: string;
}>;
export declare function revokeConsent(id: string): Promise<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    patientId: string;
    status: import(".prisma/client").$Enums.ConsentStatus;
    scope: string;
    grantedAt: Date | null;
    revokedAt: Date | null;
    expiresAt: Date | null;
    requesterId: string;
}>;
//# sourceMappingURL=consent.service.d.ts.map