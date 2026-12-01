import { RecordManager } from "@/components/admin/record-manager";
export default function ExperienceAdmin(){return <RecordManager collectionName="experience" title="Experience & milestones" fields={[{key:"title",label:"Role / milestone"},{key:"organization",label:"Organization"},{key:"timeline",label:"Timeline"},{key:"description",label:"Description"}]}/>}
