export const backupData = () => {

  const data = {

    medicines:
      JSON.parse(
        localStorage.getItem(
          "medicines"
        ) || "[]"
      ),

    bills:
      JSON.parse(
        localStorage.getItem(
          "bills"
        ) || "[]"
      ),

    suppliers:
      JSON.parse(
        localStorage.getItem(
          "suppliers"
        ) || "[]"
      ),

    purchases:
      JSON.parse(
        localStorage.getItem(
          "purchases"
        ) || "[]"
      ),
  };

  const blob =
    new Blob(
      [
        JSON.stringify(
          data,
          null,
          2
        )
      ],
      {
        type:
          "application/json",
      }
    );

  const url =
    URL.createObjectURL(
      blob
    );

  const a =
    document.createElement(
      "a"
    );

  a.href = url;

  a.download =
    "MediFlow_Backup.json";

  a.click();
};