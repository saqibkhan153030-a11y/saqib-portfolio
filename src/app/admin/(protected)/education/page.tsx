import { RecordManager } from "@/components/admin/record-manager";
export default function EducationAdmin(){return <RecordManager collectionName="education" title="Education" fields={[{key:"degree",label:"Degree / program"},{key:"institution",label:"Institution"},{key:"timeline",label:"Timeline"},{key:"details",label:"Details"}]}/>}
