from sqlmodel import SQLModel as _SQLModel
from typing import Any, Dict
from pydantic import BaseModel, ConfigDict

class SQLModel(_SQLModel):
    """
    Base class for all SQLModel models.
    Extends the base SQLModel with additional configuration.
    """
    # This allows arbitrary types in the model
    model_config = ConfigDict(
        arbitrary_types_allowed=True,
        # This ensures that the model can be serialized to dict properly
        json_schema_extra=lambda m: m.model_fields,
    )

    def dict(self, **kwargs) -> Dict[str, Any]:
        """
        Override dict method to properly serialize the model.
        """
        # Use Pydantic's model_dump method for serialization
        return self.model_dump(**kwargs)