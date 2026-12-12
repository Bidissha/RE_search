
import pickle
from pathlib import Path


# Locate the trained ML model
BASE_DIR = Path(__file__).resolve().parents[2]

MODEL_PATH = BASE_DIR / "data" / "paper_recommender_model.pkl"


class RecommendationService:

    def __init__(self):
        self.vectorizer = None
        self.knn_model = None
        self.papers_df = None

    def load_model(self):
        """Load the trained recommendation model."""

        if not MODEL_PATH.exists():
            raise FileNotFoundError(
                f"Model file not found: {MODEL_PATH}"
            )

        with open(MODEL_PATH, "rb") as file:
            model_bundle = pickle.load(file)

        self.vectorizer = model_bundle["vectorizer"]
        self.knn_model = model_bundle["knn_model"]
        self.papers_df = model_bundle["papers_df"]

        print("Recommendation model loaded successfully.")

    def recommend_papers(self, query: str, top_n: int = 5):
        """Find research papers relevant to the user's query."""

        if self.vectorizer is None:
            raise RuntimeError("Recommendation model is not loaded.")

        query_vector = self.vectorizer.transform([query])

        if query_vector.nnz == 0:
            return []

        distances, indices = self.knn_model.kneighbors(
            query_vector,
            n_neighbors=top_n
        )

        recommendations = []

        for index, distance in zip(indices[0], distances[0]):
            paper = self.papers_df.iloc[index]

            recommendations.append({
                "title": str(paper["title"]),
                "summary": str(paper["summary"]),
                "published_date": str(paper["published_date"]),
                "similarity": round(float(1 - distance), 4)
            })

        return recommendations


# Create one shared service instance
recommendation_service = RecommendationService()
