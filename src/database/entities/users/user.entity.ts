import { Entity, PrimaryGeneratedColumn, Column ,CreateDateColumn,UpdateDateColumn } from "typeorm"



@Entity("users")
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column({nullable:true, length: 255 })
  name: string

  @Column({nullable:true, length: 255 })
  username: string

  @Column({nullable:true, length: 255 })
  password: string

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
