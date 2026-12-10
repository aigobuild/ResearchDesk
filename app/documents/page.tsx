import {requireChatGPTUser} from '../chatgpt-auth';
import DocumentWorkspace from '../document-workspace';
import type {Metadata} from 'next';
export const metadata:Metadata={title:'Workroom | Document Workspace'};
export const dynamic='force-dynamic';
export default async function Page(){await requireChatGPTUser('/documents');return <DocumentWorkspace/>}
