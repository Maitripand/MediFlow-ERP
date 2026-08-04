export const restoreData = (
  file: File
) => {

  const reader =
    new FileReader();

  reader.onload =
    (event) => {

      const result =
        event.target?.result;

      if (!result) {
        return;
      }

      const data =
        JSON.parse(
          result as string
        );

      Object.keys(data)
        .forEach(
          (key) => {

            localStorage.setItem(
              key,
              JSON.stringify(
                data[key]
              )
            );

          }
        );

      alert(
        "Data restored successfully!"
      );

      window.location.reload();
    };

  reader.readAsText(file);
};