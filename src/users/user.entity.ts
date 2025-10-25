import { Entity, ObjectIdColumn, Column } from 'typeorm';

@Entity('users')
export class User {
  @ObjectIdColumn()
  _id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  name: string;

  @Column()
  avatar: string;

  @Column({ default: 'en' })
  language: string;

  @Column({ default: 'light' })
  theme: string;

  @Column()
  consents: {
    automatedAccountCreation: boolean;
    newsPrefs: {
      sources: string[];
      frequency: string;
    };
  };

  @Column()
  connectors: {
    toolId: string;
    provider: string;
    tokensEncrypted: string;
    createdAt: Date;
  }[];

  @Column()
  createdAt: Date;

  @Column()
  updatedAt: Date;
}
