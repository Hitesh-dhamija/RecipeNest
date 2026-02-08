import React, { useEffect, useState } from "react";
import axios from "axios";
import { List, Button, Card, message, Modal, Row, Col, Input } from "antd";
import {
  SaveOutlined,
  CheckOutlined,
  DownOutlined,
  MessageOutlined,
} from "@ant-design/icons";
import {
  LikeOutlined,
  HeartOutlined,
  SmileOutlined,
  FrownOutlined,
  MehOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
import Navbar from "../components/Navbar.jsx";
import "../styles/home.css";
import { useSelector } from "react-redux";

const { Meta } = Card;
import API_BASE_URL from "../constant.js";
import RecipeDetailsModal from "../components/RecipeDetailsModal.jsx";

const { TextArea } = Input;

export default function Home() {
  const [recipes, setRecipes] = useState([]);
  const [savedRecipes, setSavedRecipes] = useState([]);
  const [detailsModalVisible, setDetailsModalVisible] = useState(false);
  const [selectedRecipeDetails, setSelectedRecipeDetails] = useState({});
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const { currentUser } = useSelector((state) => state.user);
  const userID = currentUser.data.data.user._id;
  const [isModalVisible, setIsModalVisible] = useState(false);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/recipe`);
        const filteredRecipes = response.data.data.filter((recipe) => {
          return (
            recipe.name !== "test" &&
            recipe.name !== "Test" &&
            recipe.name !== "Tea"
          );
        });
        setRecipes(filteredRecipes);
      } catch (err) {
        console.error(err);
      }
    };

    const fetchSavedRecipes = async () => {
      try {
        const response = await axios.get(
          `${API_BASE_URL}/recipe/savedRecipes/ids/${userID}`,
        );
        setSavedRecipes(response.data.data.savedRecipes);
      } catch (err) {
        console.error(err);
      }
    };

    fetchRecipes();
    fetchSavedRecipes();
  }, [userID]);

  const handleComments = async (recipe) => {
    setSelectedRecipe(recipe);
    try {
      const response = await axios.get(
        `http://localhost:3000/comments/${recipe._id}`,
      );
      setComments(response.data);
    } catch (err) {
      console.error(err);
    }
    setIsModalVisible(true);
  };

  const showRecipeDetails = (recipe) => {
    setSelectedRecipe(recipe);
    setIsModalVisible(true);
  };

  const saveRecipe = async (recipeID) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/recipe/save`, {
        recipeID,
        userID,
      });
      setSavedRecipes(response.data.data.savedRecipes);
      message.success("Recipe saved!");
    } catch (err) {
      console.error(err);
      message.error("Failed to save recipe");
    }
  };
  const handleAddReaction = async (commentId, reactionType) => {
    try {
      const response = await axios.post(`http://localhost:3000/reactions/add`, {
        commentId,
        userId: userID,
        reactionType,
      });
      // Update the comments state with the new reaction
      setComments((prevComments) =>
        prevComments.map((comment) =>
          comment._id === commentId
            ? { ...comment, reactions: response.data.reactions }
            : comment,
        ),
      );
      message.success("Reaction added!");
    } catch (err) {
      console.error(err);
      message.error("Failed to add reaction");
    }
  };

  const isRecipeSaved = (id) => savedRecipes.includes(id);

  const truncateDescription = (description) => {
    const words = description.split(" ");
    if (words.length > 10) {
      return words.slice(0, 10).join(" ") + "...";
    }
    return description;
  };

  const getMoreDetailsOfRecipe = async (recipeId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/recipe/${recipeId}`);
      setSelectedRecipeDetails(response.data.data);
      setDetailsModalVisible(true);
    } catch (error) {
      console.error(error);
      message.error("Failed to fetch recipe details");
    }
  };

  const closeModal = () => {
    setDetailsModalVisible(false);
    setSelectedRecipeDetails({});
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
    setSelectedRecipe(null);
  };

  const handleAddComment = async () => {
    if (!newComment) return;
    try {
      const response = await axios.post(`http://localhost:3000/comments/`, {
        recipeID: selectedRecipe._id,
        userID,
        text: newComment,
      });
      setComments([...comments, response.data]);
      setNewComment("");
      message.success("Comment added!");
    } catch (err) {
      console.error(err);
      message.error("Failed to add comment");
    }
  };

  console.log(comments, "comments");

  return (
    <>
      <Navbar />
      <Modal
        title="Comments"
        visible={isModalVisible}
        onCancel={handleModalCancel}
        footer={null}
      >
        {selectedRecipe && (
          <div className="searchResults">
            <Card key={selectedRecipe._id} className="comments-recipeCard">
              <Row gutter={16}>
                <Col span={12}>
                  <img
                    alt={selectedRecipe.name}
                    src={selectedRecipe.recipeImg}
                    style={{ width: "100%" }}
                  />
                  <div className="recipe-details">
                    <h2>{selectedRecipe.name}</h2>
                    <p>{truncateDescription(selectedRecipe.description)}</p>
                  </div>
                </Col>
                <Col span={12}>
                  <div className="comments-section">
                    <h3>Comments</h3>
                    <List
                      dataSource={comments}
                      renderItem={(comment) => (
                        <List.Item style={{ display: "block" }}>
                          <List.Item.Meta
                            title={comment.userID?.name}
                            description={comment.text}
                          />

                          <div
                            style={{
                              display: "flex",
                              gap: "8px",
                              marginTop: "8px",
                              flexWrap: "wrap",
                            }}
                          >
                            <Button
                              icon={<LikeOutlined />}
                              onClick={() =>
                                handleAddReaction(comment._id, "like")
                              }
                            >
                              {comment.reactions?.like ?? 0}
                            </Button>

                            <Button
                              icon={<HeartOutlined />}
                              onClick={() =>
                                handleAddReaction(comment._id, "love")
                              }
                            >
                              {comment.reactions?.love ?? 0}
                            </Button>

                            <Button
                              icon={<SmileOutlined />}
                              onClick={() =>
                                handleAddReaction(comment._id, "laugh")
                              }
                            >
                              {comment.reactions?.laugh ?? 0}
                            </Button>

                            <Button
                              icon={<MehOutlined />}
                              onClick={() =>
                                handleAddReaction(comment._id, "wow")
                              }
                            >
                              {comment.reactions?.wow ?? 0}
                            </Button>
                          </div>
                        </List.Item>
                      )}
                    />

                    <TextArea
                      rows={4}
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Add a comment"
                    />
                    <Button
                      type="primary"
                      onClick={handleAddComment}
                      style={{ marginTop: "10px" }}
                    >
                      Add Comment
                    </Button>
                  </div>
                </Col>
              </Row>
            </Card>
          </div>
        )}
      </Modal>
      <div className="homeContainer container">
        <p className="sectionHeading">Recipes</p>
        <List
          grid={{
            gutter: 16,
            xs: 1,
            sm: 2,
            md: 3,
            lg: 3,
            xl: 4,
          }}
          dataSource={recipes}
          renderItem={(recipe) => (
            <List.Item>
              <Card
                className="recipeCard"
                title={recipe.name}
                cover={<img alt={recipe.name} src={recipe.recipeImg} />}
                actions={[
                  <Button
                    type="primary"
                    icon={
                      isRecipeSaved(recipe._id) ? (
                        <CheckOutlined />
                      ) : (
                        <SaveOutlined />
                      )
                    }
                    onClick={() => saveRecipe(recipe._id)}
                    disabled={isRecipeSaved(recipe._id)}
                  >
                    {isRecipeSaved(recipe._id) ? "Saved" : "Save"}
                  </Button>,

                  <Button
                    type="primary"
                    icon={<MessageOutlined />}
                    onClick={() => handleComments(recipe)}
                  ></Button>,

                  <Button
                    type="primary"
                    icon={<DownOutlined />}
                    onClick={() => getMoreDetailsOfRecipe(recipe._id)}
                  >
                    Read More
                  </Button>,
                ]}
                style={{ width: "100%" }}
              >
                <Meta description={truncateDescription(recipe.description)} />
              </Card>
            </List.Item>
          )}
        />
        <RecipeDetailsModal
          visible={detailsModalVisible}
          onCancel={closeModal}
          recipeDetails={selectedRecipeDetails}
        />
      </div>
    </>
  );
}
