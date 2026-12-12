import React, { Component } from "react";
import axios from "axios";

import Products from "../../components/Products/Products";
import Pagination from "../../components/Pagination/Pagination";

class ProductsPage extends Component {
  state = { isLoading: true, products: [], currentPage: 1, totalPages: 1 };
  componentDidMount() {
    this.fetchData(1);
  }

  pageChangeHandler = (page) => {
    this.fetchData(page);
  };

  productDeleteHandler = (productId) => {
    axios
      .delete("http://localhost:3100/products/" + productId)
      .then((result) => {
        console.log(result);
        this.fetchData();
      })
      .catch((err) => {
        this.props.onError("Deleting the product failed. Please try again later");
        console.log(err);
      });
  };

  // Load one page of products; without an argument it reloads the current page
  fetchData = (page = this.state.currentPage) => {
    axios
      .get("http://localhost:3100/products?page=" + page)
      .then((productsResponse) => {
        const { products, totalCount, pageSize } = productsResponse.data;
        const totalPages = Math.max(Math.ceil(totalCount / pageSize), 1);
        // The page can become empty, e.g. after deleting its last product: go to the last existing page
        if (page > totalPages) {
          this.fetchData(totalPages);
          return;
        }
        this.setState({
          isLoading: false,
          products: products,
          currentPage: page,
          totalPages: totalPages,
        });
      })
      .catch((err) => {
        this.setState({ isLoading: false, products: [] });
        this.props.onError("Loading products failed. Please try again later");
        console.log(err);
      });
  };

  render() {
    let content = <p>Loading products...</p>;

    if (!this.state.isLoading && this.state.products.length > 0) {
      content = (
        <Products products={this.state.products} onDeleteProduct={this.productDeleteHandler} />
      );
    }
    if (!this.state.isLoading && this.state.products.length === 0) {
      content = <p>Found no products. Try again later.</p>;
    }
    return (
      <main>
        {content}
        {!this.state.isLoading && this.state.totalPages > 1 && (
          <Pagination
            currentPage={this.state.currentPage}
            totalPages={this.state.totalPages}
            onPageChange={this.pageChangeHandler}
          />
        )}
      </main>
    );
  }
}

export default ProductsPage;
