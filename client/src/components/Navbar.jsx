import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, Popover, Button, Input, Modal, Card } from "antd";
import { useCookies } from "react-cookie";
import {
  MenuFoldOutlined,
  CloseOutlined,
  UserOutlined,
  SearchOutlined,
  DownOutlined,
  CheckOutlined,
  SaveOutlined,
} from "@ant-design/icons";
import axios from "axios";

import logo from "../assets/logo.png";
import "../styles/navbar.css";
import API_BASE_URL from "../constant.js";
import { useSelector } from "react-redux";
import SizeContext from "antd/es/config-provider/SizeContext.js";

const { Meta } = Card;

const Navbar = () => {
  const [recipes, setRecipes] = useState([]);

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

    fetchRecipes();
  }, []);

  const [_, setCookies] = useCookies(["access_token"]);
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const { currentUser } = useSelector((state) => state.user);
  const userName = currentUser.data.data.user.username;
  const userEmail = currentUser.data.data.user.email;

  const handleSearch = () => {
    const lowerCaseQuery = searchQuery.toLowerCase();
    const results = recipes.filter(
      (recipe) =>
        recipe.name.toLowerCase().includes(lowerCaseQuery) ||
        recipe.ingredients.some((ingredient) =>
          ingredient.toLowerCase().includes(lowerCaseQuery),
        ),
    );
    setFilteredRecipes(results);
    setIsModalVisible(true);
  };

  const showRecipeDetails = (recipe) => {
    setSelectedRecipe(recipe);
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    // setIsModalVisible(false);
    setSelectedRecipe(null);
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
    setSelectedRecipe(null);
  };
  const truncateDescription = (description) => {
    return description.length > 100
      ? description.substring(0, 100) + "..."
      : description;
  };

  const isRecipeSaved = (id) => {
    return false;
  };

  const saveRecipe = (id) => {};

  const getMoreDetailsOfRecipe = (id) => {};

  const logout = () => {
    setCookies("access_token", "");
    window.localStorage.clear();
    navigate("/auth/login");
  };

  const menu = (
    <Menu>
      <Menu.Item key="profile">
        <Link to="/profile">Profile</Link>
      </Menu.Item>
      <Menu.Item key="logout">
        <button onClick={logout}>Logout</button>
      </Menu.Item>
    </Menu>
  );

  const content = (
    <div>
      <p>Email: {userEmail}</p>
      <Button type="primary" onClick={logout}>
        Logout
      </Button>
    </div>
  );

  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  return (
    <nav>
      <div
        className={`navbarContainer container ${showMenu ? "showMenu" : ""}`}
      >
        <div className="logo">
          <img src={logo} alt="logo" />
        </div>
        <div className="hamburgerIcon" onClick={toggleMenu}>
          {showMenu ? (
            <CloseOutlined className="closeIcon" />
          ) : (
            <MenuFoldOutlined className="menuIcon" />
          )}
        </div>
        <div className={`menuItems ${showMenu ? "show" : ""}`}>
          <Link to="/">Home</Link>
          <Link to="/create-recipe">Create Recipes</Link>
          <Link to="/saved-recipes">Saved Recipes</Link>
          <Link to="/my-recipes">My Recipes</Link>
        </div>
        <div className="searchBar">
          <Input
            prefix={<SearchOutlined />}
            placeholder="Search recipes"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onPressEnter={handleSearch}
          />
        </div>
        <div className="userProfile">
          <Popover content={content} title={userName}>
            <span>
              <UserOutlined /> {userName}
            </span>
          </Popover>
        </div>
      </div>

      <Modal
        title="Search Results"
        visible={isModalVisible}
        onCancel={handleModalCancel}
        footer={null}
      >
        <div className="searchResults">
          {filteredRecipes.map((recipe) => (
            <Card
              key={recipe._id}
              className="searched-recipeCard"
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
                  icon={<DownOutlined />}
                  onClick={() => showRecipeDetails(recipe)}
                >
                  Read More
                </Button>,
              ]}
            >
              <Meta description={truncateDescription(recipe.description)} />
            </Card>
          ))}
        </div>
      </Modal>

      {selectedRecipe && (
        <Modal
          title="Recipe Details"
          visible={isModalVisible}
          onCancel={handleCancel}
          footer={null}
        >
          <p>
            <strong>Name: </strong> {selectedRecipe.name}
          </p>
          <p>
            <strong>Description: </strong> {selectedRecipe.description}
          </p>
          <p>
            <strong>Ingredients:</strong>{" "}
            {Array.isArray(selectedRecipe.ingredients)
              ? selectedRecipe.ingredients.join(", ")
              : ""}
          </p>
          <p>
            <strong>Instructions: </strong> {selectedRecipe.instructions}
          </p>
        </Modal>
      )}
    </nav>
  );
};

export default Navbar;
