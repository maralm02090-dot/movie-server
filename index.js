import express from "express";
import fs from "fs";

const app = express();
app.use(express.json());

const seeMovieJson = () => {
  const allMovies = fs.readFileSync("movie.json", "utf-8");
  const data = JSON.parse(allMovies);
  return data;
};
const saveMovies = (allMovies) => {
  fs.writeFileSync("expenses.json", JSON.stringify(movie, null, 2));
};

app.get("/movies", (req, res) => {
  const allMovies = seeMovieJson();
  res.json(allMovies);
});

app.get("/movies/:id", (req, res) => {
  const id = Number(req.params.id);
  const allMovies = seeMovieJson();
  const movieId = allMovies.find((movie) => {
    if (movie.id === id) {
      return res.json(movieId);
    } else {
      res.status(404).send("oldgue");
    }
  });
});

app.delete("/movies/:id", (req, res) => {
  const id = Number(req.params.id);
  const allMovies = seeMovieJson();
  const movieId = allMovies.filter((movie) => movie.id !== id);
  res.json(movieId);
});

app.put("/movies/:id", (req, res) => {
  const allMovies = seeMovieJson();
  const watched = req.body;
  const id = Number(req.params.id);
  const movieId = allMovies.find((movie) => movie.id === id);
  allMovies.push({ ...movieId, watched: watched });
  saveMovies(allMovies);

  if (!movieId) {
    res.status(404).send("Boldgue");
  } else {
    return res.json(allMovies);
  }
});

app.post("/movies", (req, res) => {
  const allMovies = seeMovieJson();
  const newMovie = req.body;
  const newId = allMovies[allMovies.length - 1].id + 1;
  allMovies.push({ ...newMovie, id: newId });

  fs.writeFileSync[("movie.json", JSON.stringify(allMovies, null, 2))];

  return res.json(allMovies);
});

app.listen("4000", (error) => {
  if (error) throw error;
  console.log("http://localhost:4000");
});
