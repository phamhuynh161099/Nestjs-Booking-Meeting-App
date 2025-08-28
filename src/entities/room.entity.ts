import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Area } from "./area.entity";

@Entity({
    name: 'tb_room'
})
export class Room {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        length: 50,
        comment: '',
    })
    name: string;


    @ManyToOne(
        () => Area
        // , (area) => area.rooms
    )
    @JoinColumn({ name: "area_id" }) // Thay vì "areaId"
    // @JoinColumn({ referencedColumnName: "name" }) // Tham chiếu đến cột "name"
    area: Area;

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