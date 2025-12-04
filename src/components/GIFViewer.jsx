import { useEffect, useState } from "react";
import axios from "axios";
import { Card, Row, Button, Col, Badge } from "react-bootstrap";

const TENOR_URL = import.meta.env.VITE_TENOR_URL;
const TENOR_KEY = import.meta.env.VITE_TENOR_KEY;

export default function GIFViewer() {
  const [gifs, setGifs] = useState([]);
  const [term, setTerm] = useState("");
  const [title, setTitle] = useState(term);
  const [random, setRandom] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    onRandom();
    onFeatured();
  }, []);

  const handleChange = (e) => {
    setTerm(e.target.value);
  };

  const searchGifs = (e, random = false, localTerm = term) => {
    if (localTerm !== "") {
      setTitle(localTerm);
      axios
        .get(
          `${TENOR_URL}/search?key=${TENOR_KEY}&q=${localTerm}${
            random ? "&random=true&limit=1" : ""
          }`
        )
        .then((response) => {
          setGifs(response.data.results);
        })
        .catch((error) => console.log(error));
    } else {
      onFeatured();
    }
    getSuggestions(localTerm);
    if (random === false) setTerm("");
  };

  const handleKeyUp = (e) => {
    if (e.key === "Enter") {
      searchGifs();
    }
  };

  const onFeatured = () => {
    setTitle("");
    axios
      .get(`${TENOR_URL}/featured?key=${TENOR_KEY}`)
      .then((response) => {
        console.log(response.data);
        setGifs(response.data.results);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const onRandom = () => {
    axios.get("https://random-word-api.herokuapp.com/word").then((response) => {
      setRandom(response.data);
      getSuggestions(response.data[0]);
    });
    setTitle("Random Gif");
    console.log(random);
    axios
      .get(
        `${TENOR_URL}/search?key=${TENOR_KEY}&q=${random}&random=true&limit=1`
      )
      .then((response) => {
        setGifs(response.data.results);
      })
      .catch((error) => console.log(error));
  };

  const getSuggestions = (_term) => {
    axios
      .get(`${TENOR_URL}/search_suggestions?key=${TENOR_KEY}&q=${_term}`)
      .then((response) => {
        console.log("Suggestions = ", response.data.results);
        setSuggestions(response.data.results);
      })
      .catch((error) => console.log(error));
  };

  const clickSuggestion = (e) => {
    console.log(e.target.id);
    setTerm(e.target.id);
    searchGifs(e, false, e.target.id);
  };

  const gifComponents = gifs.map((g) => {
    return <GIFCard key={g.id} gif={g} />;
  });

  const suggestionList = suggestions.map((s, i) => {
    return (
      <Badge
        pill
        key={i}
        id={s}
        bg="light"
        text="dark"
        border="primary"
        onClick={clickSuggestion}
        className="mx-1 suggestion-badge"
      >
        {" "}
        {s}
      </Badge>
    );
  });

  return (
    <>
      <h1>{title}</h1>
      <div className="search align-middle">
        <input
          type="text"
          value={term}
          onChange={handleChange}
          onKeyUp={handleKeyUp}
        />
        <Button className="mx-2" variant="primary" onClick={searchGifs}>
          Search
        </Button>
        <br />
        {suggestionList}
      </div>
      <div>
        <Button className="mx-1" variant="warning" onClick={onFeatured}>
          Featured
        </Button>
        <Button className="mx-1" variant="danger" onClick={onRandom}>
          Random
        </Button>
      </div>
      <Row md={3} xs={1} className="g-4">
        {gifComponents}
      </Row>
    </>
  );
}

const GIFCard = ({ gif }) => {
  return (
    <Col>
      <Card>
        <Card.Img variant="top" src={gif.media_formats.mediumgif.url} />
        <Card.Body>
          <Card.Title>
            <a target="_blank" href={gif.itemurl}>
              {" "}
              {gif.content_description}{" "}
            </a>
          </Card.Title>
        </Card.Body>
      </Card>
    </Col>
  );
};
