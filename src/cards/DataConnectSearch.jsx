import {
  Typography,
  Button,
  TextField,
} from "@ellucian/react-design-system/core";
import { useCardInfo, useData } from "@ellucian/experience-extension-utils";
import { useEffect, useState } from "react";

export function DataConnectSearch() {
  // Pull card metadata used by the backend pipeline to scope this request.
  const {
    cardId,
    serverConfigContext: { cardPrefix },
  } = useCardInfo();

  const { authenticatedEthosFetch } = useData();
  // Controlled input value from the text field.
  const [bannerId, setBannerId] = useState("");
  // Stores a person record returned by the pipeline.
  const [personData, setPersonData] = useState(null);

  // Calls the Experience pipeline endpoint using card context + entered Banner ID.
  const fetchData = async () => {
    // TODO: Change this to match the pipeline created in your environment.
    const pipelineName = "poc-get-person-by-whatever";
    const params = new URLSearchParams({
      cardId,
      cardPrefix,
      bannerId,
    });

    const response = await authenticatedEthosFetch(
      `${pipeline}?${params.toString()}`,
    );

    // Parse the HTTP response body into JSON and store it in state to be rendered.
    const data = await response.json();
    setPersonData(data[0]);
  };

  // Run once on initial render so the card attempts an initial lookup.
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <Typography variant="h2">
        Search people in data connect by banner ID
      </Typography>
      <Typography>
        <TextField
          label="Banner ID"
          placeholder="Enter a banner ID"
          size="default"
          value={bannerId}
          onChange={(ev) => setBannerId(ev.target.value)}
        />

        <Button onClick={fetchData}>Search</Button>
      </Typography>

      <div>
        {personData && (
          <>
            <Typography variant="h3">Person Record</Typography>
            <pre>{JSON.stringify(personData, null, 2)}</pre>
          </>
        )}
      </div>
    </>
  );
}