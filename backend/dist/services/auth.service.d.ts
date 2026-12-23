export interface RegisterInput {
    email: string;
    password: string;
    fullName: string;
    phone?: string;
    role?: string;
    language?: string;
}
export interface LoginInput {
    email: string;
    password: string;
}
export declare function register(input: RegisterInput): Promise<{
    user: any;
    token: never;
}>;
export declare function login(input: LoginInput, ipAddress?: string): Promise<{
    user: any;
    token: never;
}>;
export declare function changeLanguage(userId: string, language: string): Promise<{
    id: string;
    email: string;
    role: import(".prisma/client").$Enums.UserRole;
    language: import(".prisma/client").$Enums.Language;
}>;
export declare function getProfile(userId: string): Promise<{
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
    caregiverProfile: {
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        address: string | null;
        relationship: string | null;
    } | null;
    doctorProfile: {
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        licenseNumber: string | null;
        specialization: string | null;
        hospital: string | null;
    } | null;
    pharmacistProfile: {
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        licenseNumber: string | null;
        pharmacyName: string | null;
    } | null;
    ashaProfile: {
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        workerId: string | null;
        ward: string | null;
    } | null;
    id: string;
    email: string;
    role: import(".prisma/client").$Enums.UserRole;
    language: import(".prisma/client").$Enums.Language;
    createdAt: Date;
    fullName: string;
    phone: string | null;
    isActive: boolean;
    emailVerified: boolean;
    lastLoginAt: Date | null;
} | null>;
//# sourceMappingURL=auth.service.d.ts.map