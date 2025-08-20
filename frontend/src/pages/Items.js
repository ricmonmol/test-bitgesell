import React, { useEffect } from "react";
import { useData } from "../state/DataContext";
import { Link } from "react-router-dom";
import { FixedSizeList } from "react-window";

function Items() {
  const { items, fetchItems } = useData();

  useEffect(() => {
    const abortController = new AbortController();
    // let active = true;

    // Intentional bug: setState called after component unmount if request is slow
    fetchItems(abortController.signal).catch((error) => {
      console.error(error);
    });

    // Clean‑up to avoid memory leak (candidate should implement)
    return () => {
      // active = false;
      abortController.abort();
    };
  }, [fetchItems]);

  if (!items.length) return <p>Loading...</p>;

  const styles = {
    container: {
      maxWidth: "1200px",
      height: "auto",
      margin: "0 auto",
      padding: "20px",
      display: "flex",
      flexDirection: "column",
    },
    title: {
      textAlign: "center",
      marginBottom: "30px",
      color: "#333",
    },
    grid: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "40px",
    },
    itemCard: {
      border: "1px solid #e0e0e0",
      borderRadius: "8px",
      padding: "15px",
      textDecoration: "none",
      color: "rgb(63 181 117)",
      width: "200px",
      display: "flex",
      justifyContent: "center",
    },
  };
  const ItemsRenderer = ({ index }) => {
    const item = items[index];

    return (
      <div
        key={item.id}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "60px",
        }}
      >
        <Link
          to={"/items/" + item.id}
          style={{
            border: "1px solid #e0e0e0",
            borderRadius: "8px",
            padding: "15px",
            textDecoration: "none",
            color: "rgb(63 181 117)",
            width: "200px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          {item.name}
        </Link>
      </div>
    );
  };
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Items</h2>
      <div style={styles.grid}>
        <FixedSizeList
          height={500}
          width={400}
          itemSize={40}
          itemCount={items.length}
        >
          {ItemsRenderer}
        </FixedSizeList>
      </div>
    </div>
  );
}

export default Items;
