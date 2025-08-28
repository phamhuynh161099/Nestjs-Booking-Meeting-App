import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Room } from "./room.entity";

@Entity({ name: 'tb_area' })
export class Area {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        length: 50,
        comment: '',
    })
    name: string;


    @OneToMany(() => Room, (room) => room.area)
    rooms: Room[]

    @Column({
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
    })
    createdAt: Date;
    @Column({
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
    })
    updatedAt: Date;
}