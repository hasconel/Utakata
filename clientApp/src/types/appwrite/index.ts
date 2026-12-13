
import { Models } from "node-appwrite";

/*
 * node-appwrite 17 以降、Models.Document には「どんな項目でも持てる」索引シグネチャが無くなった
 * （Models.DefaultDocument の方へ移った）。ここの型は、宣言していない項目（inbox や replies など）も
 * 読んでいるので、以前の Models.Document と同じ振る舞いになるよう、それぞれに付け直している。
 */

export interface Actor extends Models.Document {
  [key: string]: any;
  userId: string;
  preferredUsername: string;
  actorId: string;
  publicKey: string;
  displayName?: string;
  mutedUsers?: string[];
  avatarUrl?: string;
  backgroundUrl?: string;
  bio?: string;
  userUrl?: string;
}

export interface Follow extends Models.Document {
  [key: string]: any;
  object: string;
  actor: string;
  id: string;
}

export interface Like extends Models.Document {
  [key: string]: any;
  object: string;
  actor: string;
  id: string;
}

export interface Notification extends Models.Document {
  [key: string]: any;
  type: string;
  from: string;
  to: string;
  target?: string;
  read: boolean;
  id: string;
}

export interface Post extends Models.Document {
  [key: string]: any;
  content: string;
  username: string;
  activityId: string;
  published: string;
  inReplyTo?: string;
  attributedTo?: string;
  attachment?: string[];
  avatar?: string;
  raw?: string;
  to?: string[];
  cc?: string[];
  deleted?: boolean;
}

export interface ActorSub extends Models.Document {
  [key: string]: any;
  followersCount: number;
  followingCount: number;
  id: string;
}

export interface PostSub extends Models.Document {
  [key: string]: any;
  repliesCount?: number;
  likedActors?: string[];
  activityId: string;
  likeCount?: number;
}