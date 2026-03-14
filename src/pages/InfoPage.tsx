import { useNavigate, useParams, useSearchParams } from "react-router";

function InfoPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query");
  const key = searchParams.get("key");

  const navigate = useNavigate();

  const navigateToHome = () => {
    // login task

    navigate("/");
  };

  return (
    <div>
      InfoPage - {id} - {query} - {key}
      <button onClick={navigateToHome}>click me</button>
    </div>
  );
}

export default InfoPage;
