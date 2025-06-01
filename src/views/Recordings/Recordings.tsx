import RecordingsTable from "../../Components/RecordingsTable/RecordingsTable";
import RecordingUploader from "../../Components/RecordingUploader/RecordingUploader";

const Recordings = () => {
  return (
    <div>
      <RecordingUploader />
      <RecordingsTable />
    </div>
  );
};

export default Recordings;
