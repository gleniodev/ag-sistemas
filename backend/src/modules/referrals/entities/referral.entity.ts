import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Member } from '../../members/entities/member.entity';

export enum ReferralStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  CLOSED = 'closed',
  LOST = 'lost',
}

@Entity('referrals')
export class Referral {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'from_member_id', type: 'uuid' })
  fromMemberId: string;

  @ManyToOne(() => Member, (member) => member.referralsGiven)
  @JoinColumn({ name: 'from_member_id' })
  fromMember: Member;

  @Column({ name: 'to_member_id', type: 'uuid' })
  toMemberId: string;

  @ManyToOne(() => Member, (member) => member.referralsReceived)
  @JoinColumn({ name: 'to_member_id' })
  toMember: Member;

  @Column({ name: 'client_name', type: 'varchar', length: 255 })
  clientName: string;

  @Column({ name: 'client_contact', type: 'varchar', length: 255, nullable: true })
  clientContact: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ name: 'estimated_value', type: 'decimal', precision: 10, scale: 2, nullable: true })
  estimatedValue: number;

  @Column({
    type: 'enum',
    enum: ReferralStatus,
    default: ReferralStatus.PENDING,
  })
  status: ReferralStatus;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
