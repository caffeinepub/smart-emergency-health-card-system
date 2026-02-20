import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Allergy {
    name: string;
    severity: string;
}
export type Time = bigint;
export interface Reminder {
    id: string;
    createdAt: Time;
    createdBy: Principal;
    text: string;
    time: Time;
}
export interface Hospital {
    name: string;
    availability: boolean;
    distanceKm: number;
    phoneNumber: string;
}
export interface EmergencyContact {
    name: string;
    phone: string;
}
export interface HealthTip {
    id: string;
    tip: string;
    createdAt: Time;
}
export interface UserProfile {
    name: string;
}
export interface Patient {
    healthCardId: string;
    medicalCondition: string;
    name: string;
    emergencyContact: EmergencyContact;
    profession: string;
    neighbours: Array<EmergencyContact>;
    email: string;
    bloodGroup: string;
    address: string;
    medicalInsurance: boolean;
    mobile: string;
    registrationTime: Time;
    allergies: Array<Allergy>;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addHealthTip(tip: string): Promise<void>;
    addHospital(name: string, distanceKm: number, phoneNumber: string, availability: boolean): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllEmergencyAlertLogs(): Promise<Array<[string, string]>>;
    getAllPatients(): Promise<Array<Patient>>;
    getAllReminders(): Promise<Array<Reminder>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCardById(patId: Principal): Promise<Patient | null>;
    getHealthCard(callerId: Principal): Promise<Patient | null>;
    getHealthTips(): Promise<Array<HealthTip>>;
    getHospitals(): Promise<Array<Hospital>>;
    getPatient(lookupPrincipal: Principal): Promise<Patient | null>;
    getReminders(): Promise<Array<Reminder>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    registerPatient(name: string, mobile: string, email: string, profession: string, medicalInsurance: boolean, bloodGroup: string, medicalCondition: string, allergies: Array<Allergy> | null, address: string, emergencyContact: EmergencyContact, neighbours: Array<EmergencyContact>): Promise<string>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    sendEmergencyAlerts(location: string): Promise<void>;
    setReminder(id: string, text: string, time: Time): Promise<void>;
}
