import { createContext, useState, useEffect, useContext } from "react";
import PropTypes from "prop-types";
import { getFromIPFS, getPinnedData } from "../components/pinata";

export const PinataContext = createContext();

export const PinataProvider = ({ children }) => {
  const [pinnedData, setPinnedData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchPinnedData = async () => {
    setLoading(true);
    try {
      const data = await getPinnedData();
      setPinnedData(data);
      setLoading(false);
    } catch (err) {
      setError("Error fetching pinned data: " + err.message);
      setLoading(false);
    }
  };

  const fetchFileFromIPFS = async (ipfsHash) => {
    setLoading(true);
    try {
      const data = await getFromIPFS(ipfsHash);
      setLoading(false);
      return data;
    } catch (err) {
      setError("Error fetching file from IPFS: " + err.message);
      setLoading(false);
      throw err;
    }
  };

  useEffect(() => {
    fetchPinnedData();
  }, []);

  return (
    <PinataContext.Provider
      value={{ pinnedData, fetchFileFromIPFS, loading, error }}
    >
      {children}
    </PinataContext.Provider>
  );
};

PinataProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const usePinata = () => useContext(PinataContext);
