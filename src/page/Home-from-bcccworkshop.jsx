import { spacing20 } from "@ellucian/react-design-system/core/styles/tokens";
import { makeStyles, Typography } from "@ellucian/react-design-system/core";
import { useLocation } from "react-router-dom";
import {
  useCardInfo,
  useData,
  usePageControl,
} from "@ellucian/experience-extension-utils";
import { useEffect } from "react";

const useStyles = makeStyles()({
  card: {
    margin: `0 ${spacing20}`,
  },
});

const HomePage = () => {
  const { classes } = useStyles();
  const { setPageTitle } = usePageControl();

  setPageTitle("Person Information");

  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const bannerId = params.get("bannerId");

  const {
    cardId,
    serverConfigContext: { cardPrefix },
  } = useCardInfo();

  const { authenticatedEthosFetch } = useData();

  // Will fetch data from the pipeline given.
  const fetchData = async () => {
    const response = await authenticatedEthosFetch(
      `poc-get-person-by-whatever?cardId=${cardId}&cardPrefix=${cardPrefix}&bannerId=${bannerId}`,
    );

    // Returns a Response object, so we need to read the JSON data from it.
    const data = await response.json(); // turns bytes/strings into valid JS value
    console.log({ data });
  };

  // React baseline hook to add side-effects when certain changes/data happens
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className={classes.card}>
      <Typography>{params.get("name")}</Typography>
      <Typography>{params.get("bannerId")}</Typography>
    </div>
  );
};

export default HomePage;
