import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('parking_syncinvoice')
export class ParkingSyncInvoice {
  @PrimaryGeneratedColumn("uuid")
  id: number;

  @Column({ name: 'refid', length: 50 })
  refId: string;

  @Column({ name: 'invoicedata', type: 'longtext', nullable: true })
  invoiceData: string;

  @Column({ name: 'resultcode', type: 'int', nullable: true })
  resultCode: number;
}
