import { Doctor } from '../../doctors/entities/doctor.entity';
export declare class Specialty {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    doctors: Doctor[];
}
